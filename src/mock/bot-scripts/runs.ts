import { GATED_STEP } from '../gated-step'
import type { Step } from '@/features/chat'
import { MOCK_RUN_SCRIPT as SCRIPT, MOCK_RUN_WAIT as WAIT, MOCK_RUNS_COPY as COPY, MOCK_RUNS_MATCH as MATCH, MOCK_RUN_SCORE_CHANGE as SCORE_CHANGE } from '../constants'
import type { ChatFrame as Frame, MockExtRun, MockNextSteps, MockPicked, MockRunPlan, MockToolFrame as Tool, MockWebPlan } from '../types'
import { STATUS_STEPS } from '@/features/chat/constants'
import { DRAFT_V1_MD } from './cards'
import { PROFILE_REVIEW_COUNTS, PROFILE_REVIEW_HUNKS } from './review-doc'
import { choiceSurface, confirmSurface, editSurface, pageReadSurface, profileSurface, surface, todoSurface } from './surfaces'

const s = (wait: number, frame: Frame): Step => ({ wait, frame })
const status = (text: string): Frame => ({ type: 'status', text })
const agent = (text: string): Frame => ({ type: 'token', text })
const tool = (name: string, summary: string, target: string | undefined, state: Tool['state'], resultLine?: string, extra?: string[]): Tool => ({
  type: 'tool', name, summary, state, ...(target ? { target } : {}), ...(resultLine ? { resultLine } : {}), ...(extra ? { extra } : {}),
})
const todo = (id: string, labels: string[], done: number, added = -1): Frame => todoSurface(id, labels, done, added)
const ask = (card: Frame) => s(WAIT.ask, card)
const numbered = (id: string, title: string, labels: string[], selected = 0) => choiceSurface(id, title, labels, selected ? { recommended: selected } : {})
const done = s(WAIT.quick, { type: 'done', operation: null })
const awaitingDone = s(WAIT.quick, { type: 'done', operation: null, awaiting: 'approval' })
const awaitingChoiceDone = s(WAIT.quick, { type: 'done', operation: null, awaiting: 'choice' })
const DOC = SCRIPT.doc

export const RESUME = COPY.resume
export const MOA = COPY.moa
export const PROFILE_TODO = [COPY.readProfile, COPY.sortRequirements, COPY.fitScore, COPY.fixCareer, COPY.saveProfile]
export const TODO = [COPY.readResume, COPY.sortRequirements, COPY.fitScore, COPY.fixCareer, COPY.makeProfile]
const FILE_TODO = TODO
const FILE_PAGE = COPY.filePage
export const TODO_PLUS = [COPY.readResume, COPY.sortRequirements, COPY.fitScore, COPY.fixCareer, COPY.writeCoverLetter, COPY.makeProfile]
const DWELL = WAIT.dwell
const REVIEW_HOLD = WAIT.reviewHold
const JD_RUN_HOLD = WAIT.jdRunHold
const QUALITY_LATER = WAIT.qualityLater
const after = (steps: Step[], ms: number): Step[] => steps.map((st, i) => (i === 0 ? { ...st, wait: ms } : st))
const HOLD = WAIT.hold
export const JD_LINES = [COPY.jdKotlin, COPY.jdSpring, COPY.jdRdbms, COPY.jdTraffic, COPY.jdDomain, COPY.jdPreferred]

const tailorRead: Step[] = [
  s(WAIT.quick, status(COPY.skimming)),
  s(WAIT.think, agent(COPY.tailorIntro)),
  s(WAIT.pause, todo('todo', TODO, 0)),
  s(WAIT.beat, tool('resume', COPY.readResume, RESUME, 'run', COPY.readingPages)),
  s(WAIT.read, tool('resume', COPY.readResume, RESUME, 'ok', COPY.resumeSummary)),
  s(WAIT.quick, todo('todo', TODO, 1)),
  s(WAIT.quick, tool('jd', COPY.readPosting, MOA, 'run', COPY.pullingRequirements)),
  s(WAIT.scan, tool('jd', COPY.readPosting, MOA, 'ok', COPY.requirementCount, JD_LINES)),
]

const fixDocRun: Step[] = [
  s(WAIT.quick, status(COPY.readingDoc)),
  s(WAIT.beat, tool('resume', COPY.readResume, RESUME, 'run', COPY.readingDoc)),
  s(HOLD, tool('resume', COPY.readResume, RESUME, 'ok', COPY.resumeSummary)),
  done,
]

const tailorFit = (labels: string[], added = -1, hold: number = DWELL): Step[] => [
  s(WAIT.quick, todo('todo', labels, 2, added)),
  s(WAIT.tick, status(added < 0 ? COPY.comparingStack : COPY.comparingLevel)),
  s(WAIT.quick, tool('fit', COPY.fitScore, added < 0 ? COPY.fiveItems : COPY.continued, 'run', added < 0 ? COPY.comparingStack : COPY.comparingLevel)),
  s(hold + WAIT.tool, tool('fit', COPY.fitScore, COPY.fiveItems, 'ok', COPY.fitWeak)),
  s(WAIT.pause, todo('todo', labels, 3, added)),
  s(WAIT.ask, agent(COPY.careerFixed)),
  s(WAIT.beat, status(COPY.scribbling)),
  s(WAIT.work, tool('edit', COPY.editResume, COPY.careerMoa, 'wait', COPY.editLines(PROFILE_REVIEW_COUNTS.added, PROFILE_REVIEW_COUNTS.removed))),
  ask(editSurface('tailor-apply', PROFILE_REVIEW_HUNKS.map(({ sign, text }) => ({ sign, text })), DOC, COPY.editTitle(PROFILE_REVIEW_COUNTS.added, PROFILE_REVIEW_COUNTS.removed))),
]

const TASK_RESULT = COPY.taskResult
export const PROFILE_NAME = COPY.profileName
const profileDone = (wait: number, score: string): Step[] => [s(wait + WAIT.quick, profileSurface(`result-profile-${score}`, PROFILE_NAME, DOC))]
const profileCard = (score: string): Step[] => [
  s(WAIT.pause, tool('task', COPY.editProfile, COPY.profileCareer, 'ok', TASK_RESULT)),
  s(WAIT.quick, todo('todo', PROFILE_TODO, PROFILE_TODO.length)),
  ...profileDone(WAIT.quick, score),
]
const finish = (score: string): Step[] => [...profileCard(score), done]

const EXT_FILE = COPY.extFile
const ext = (o: MockExtRun): Step[] => {
  const labels = o.todo ?? FILE_TODO
  const saved = o.saved ?? true
  return [
    ...(o.bare
      ? []
      : [
          s(WAIT.quick, tool('task', COPY.editResume, COPY.uploadedCareer, 'ok', TASK_RESULT)),
          s(WAIT.quick, tool('pdf', COPY.makePdf, COPY.modernTemplate, 'ok', FILE_PAGE)),
          s(WAIT.quick, todo('todo', labels, labels.length)),
        ]),
    s(WAIT.ask, surface(saved ? 'result' : 'result-save-failed', `result-${o.fileName ?? EXT_FILE}-${saved ? 'saved' : 'failed'}`)),
    done,
  ]
}
const fileRun = (): Step[] => ext({})

const tailorDone = (labels: string[]): Step[] => [
  s(WAIT.beat, todo('todo', labels, labels.length - 1)),
  s(WAIT.quick, status(COPY.savingProfile)),
  s(WAIT.quick, todo('todo', labels, labels.length)),
  ...finish(SCORE_CHANGE),
]

export const tailorResume: Step[] = [
  s(WAIT.quick, { type: 'think', seconds: SCRIPT.thinkSeconds, phase: 'think' }),
  s(WAIT.say, agent(COPY.tailorResume)),
  s(WAIT.beat, status(COPY.refitting)),
  ...tailorFit(TODO_PLUS, SCRIPT.coverLetterAt, HOLD),
]

const failRun: Step[] = [
  s(WAIT.quick, status(COPY.skimming)),
  s(WAIT.beat, tool('resume', COPY.readResume, RESUME, 'run', COPY.readingPages)),
  s(WAIT.work, tool('resume', COPY.readResume, RESUME, 'ok', COPY.resumeSummaryShort)),
  s(WAIT.quick, tool('gh', COPY.lookGithub, 'seojun-kim', 'run', COPY.skimmingRepos)),
  s(WAIT.retry, tool('gh', COPY.lookGithub, 'seojun-kim', 'wait', COPY.githubRetried)),
  s(WAIT.quick, tool('jd', COPY.readPosting, COPY.careersPage, 'run', COPY.readingBody)),
  s(WAIT.scan, { ...tool('jd', COPY.readPosting, COPY.careersPage, 'err'), result: { error: COPY.loginRequired } }),
  s(WAIT.pause, agent(COPY.missingRequirements)),
  ask(numbered('fail-choice', COPY.whatNext, [COPY.pastePosting, COPY.proceedAsIs, COPY.pickPushPosting])),
]

const say = (text: string): Step[] => [s(WAIT.say, agent(text)), done]

const ph0: Step[] = [
  s(WAIT.beat, status(COPY.thinking)),
  s(WAIT.say, agent(COPY.askFirst)),
  ask(numbered('ph0', COPY.howToProceed, [COPY.resumeFirst, COPY.experienceFirst, COPY.stop])),
]
const ph0Input: Step[] = [
  s(WAIT.ask, agent(COPY.findMaterials)),
  s(WAIT.beat, tool('find', COPY.findMaterialsTool, COPY.myDocsBookmarks, 'run', COPY.skimmingDocs)),
  s(WAIT.work, tool('find', COPY.findMaterialsTool, COPY.myDocsBookmarks, 'ok', COPY.materialsFound)),
  ask(surface('choice-sections', 'ph0-input')),
]
const ph0Start: Step[] = [
  s(WAIT.pause, tool('input', COPY.sortInput, undefined, 'ok', COPY.inputSummary(RESUME, MOA))),
  ask(numbered('ph0-start', COPY.startAnalysis, [COPY.start, COPY.changeMaterials, COPY.quit])),
]
const ph1Fit = (plan: MockRunPlan, gateWait: number = WAIT.ask): Step[] => [
  s(WAIT.beat, surface(plan === 'FREE' ? 'fit-locked' : 'fit', `fit-${plan}`)),
  { ...ask(numbered('ph1-fit', COPY.fitResume, [COPY.fix, COPY.feedbackOnly, COPY.scoreOnly])), wait: gateWait },
]
const ph1Plan = (plan: MockWebPlan, gateWait?: number): Step[] => [
  s(WAIT.quick, tool('fit', COPY.fitScore, COPY.weightedItems, 'ok', COPY.fitPoints)),
  ...ph1Fit(plan, gateWait),
  awaitingChoiceDone,
]
export const PH1 = [COPY.readResume, COPY.lookGithub, COPY.analyzePosting, COPY.fitScore]
const ph1: Step[] = [
  s(WAIT.quick, status(COPY.skimming)),
  s(WAIT.beat, todo('todo1', PH1, 0)),
  s(WAIT.quick, tool('resume', COPY.readResume, RESUME, 'run', COPY.readingPages)),
  s(WAIT.tool, tool('resume', COPY.readResume, RESUME, 'ok', COPY.resumeSummary)),
  s(WAIT.quick, todo('todo1', PH1, 1)),
  s(WAIT.quick, tool('gh', COPY.lookGithub, 'seojun-kim', 'run', COPY.skimmingRepos)),
  s(WAIT.scan, tool('gh', COPY.lookGithub, 'seojun-kim', 'ok', COPY.reposRelevant, ['payment-retry-lab', 'settle-pipeline', 'kotlin-ledger'])),
  s(WAIT.beat, agent(COPY.repoFound)),
  s(WAIT.quick, todo('todo1', PH1, 2)),
  s(WAIT.quick, status(COPY.pullingStack)),
  s(WAIT.tick, tool('jd', COPY.readPosting, MOA, 'run', COPY.pullingStack)),
  s(JD_RUN_HOLD, tool('jd', COPY.readPosting, MOA, 'ok', COPY.requirementCount, JD_LINES)),
  s(WAIT.quick, todo('todo1', PH1, 3)),
  s(WAIT.quick, status(COPY.fitting)),
  s(WAIT.quick, tool('fit', COPY.fitScore, COPY.weightedItems, 'run', COPY.scoringItems)),
  s(WAIT.scan, tool('fit', COPY.fitScore, COPY.weightedItems, 'ok', COPY.fitPoints)),
  s(WAIT.quick, todo('todo1', PH1, 4)),
  ...ph1Fit('PRO'),
  awaitingChoiceDone,
]
const feedbackOnly: Step[] = [
  s(WAIT.beat, tool('fbt', COPY.sortFeedback, COPY.postingVsResume, 'ok', COPY.threeFixes)),
  s(WAIT.pause, agent(COPY.fixesIntro)),
  s(WAIT.beat, surface('plan-feedback', 'plan:feedback')),
  ask(numbered('feedback', COPY.applyFeedback, [COPY.edit, COPY.keepAsIs, COPY.stop])),
]
export const startDocument: Step[] = [
  s(WAIT.pause, agent(COPY.draftExists)),
  s(WAIT.tick, agent(`\n${DRAFT_V1_MD}`)),
  ask(numbered('start-document', COPY.continueDraft, [COPY.continueWriting, COPY.startOver])),
]
const ph2: Step[] = [
  s(WAIT.quick, status(COPY.pondering)),
  s(WAIT.quick, tool('strategy', COPY.strategy, COPY.postingVsCareer, 'run', COPY.planningSections)),
  s(WAIT.scan, tool('strategy', COPY.strategy, COPY.postingVsCareer, 'ok', COPY.strategySummary)),
  s(WAIT.beat, agent(COPY.fixPlan)),
  s(WAIT.beat, surface('plan-strategy', 'plan:strategy')),
  ask(numbered('ph2', COPY.writeDraftAsk, [COPY.writeDraft, COPY.viewFeedback, COPY.stop])),
]
const PH3 = [COPY.sectionSummary, COPY.sectionCareer, COPY.sectionProjects, COPY.sectionSkills, COPY.sectionEducation]
const ph3Open: Step[] = [
  s(WAIT.quick, status(COPY.scribbling)),
  s(WAIT.quick, todo('todo3', PH3, 1)),
  s(WAIT.tick, status(COPY.writingCareer)),
  s(WAIT.tick, tool('draft', COPY.writeDraft, COPY.draftCareer, 'run', COPY.writingCareer)),
]
const paper = s(WAIT.beat, surface('paper', 'paper:draft'))
const DRAFT_REVIEW_MD = [
  COPY.draftMade,
  COPY.draftApi,
  COPY.draftProject,
  COPY.draftKafka,
  COPY.draftClub,
  COPY.draftLink(DOC),
].join('\n')
const ph3Rest = (wait: number): Step[] => [
  s(wait, todo('todo3', PH3, 3)),
  s(WAIT.work, todo('todo3', PH3, 5)),
  s(WAIT.beat, tool('draft', COPY.writeDraft, COPY.draftV1, 'ok', COPY.draftShape)),
  s(WAIT.beat, agent(DRAFT_REVIEW_MD)),
  s(WAIT.beat, status(COPY.reviewingDraft)),
]
const ph3Boost: Step[] = [
  s(WAIT.quick, status(COPY.boosting)),
  s(WAIT.quick, tool('boost1', COPY.boost1, COPY.keyword, 'run', COPY.addingKeywords)),
  s(WAIT.tool, tool('boost1', COPY.boost1, COPY.keyword, 'ok', COPY.boost1Result)),
  s(WAIT.quick, tool('boost2', COPY.boost2, COPY.careerMoa, 'run', COPY.quantifying)),
  s(WAIT.tool, tool('boost2', COPY.boost2, COPY.careerMoa, 'ok', COPY.boost2Result)),
  s(WAIT.quick, tool('boost3', COPY.boost3, COPY.domain, 'run', COPY.rewritingDomain)),
  s(WAIT.tool, tool('boost3', COPY.boost3, COPY.domain, 'ok', COPY.boost3Result)),
  s(WAIT.beat, surface('fit-boost', 'fit-boost')),
  ask(numbered('ph3-boost', COPY.boostAgainAsk, [COPY.boostAgain, COPY.stopHere, COPY.stop])),
]
const ph3: Step[] = [...ph3Open, ...ph3Rest(DWELL), s(REVIEW_HOLD, status(COPY.reviewingDraft)), ...ph3Boost]
const ph3Writing: Step[] = [...ph3Open, paper, ...ph3Rest(HOLD), ...ph3Boost]
const QUALITY_HOLD = WAIT.qualityHold
const DESIGN_ASK = ask(surface('choice-templates', 'ph4-design'))
const ph4Design: Step[] = [
  s(QUALITY_HOLD, agent(COPY.pickTemplate)),
  s(WAIT.tick, tool('design', COPY.pickDesign, undefined, 'ok')),
  s(WAIT.quick, agent(COPY.verifiedPickDesign)),
  DESIGN_ASK,
]
const QUALITY_MD = [
  COPY.qualityDone,
  COPY.qualityTypo,
  COPY.qualityDate,
  COPY.qualityDots,
  COPY.qualityTense,
  COPY.qualityTone,
].join('\n')
const ph4Check: Step[] = [
  s(WAIT.quick, status(COPY.checking)),
  s(WAIT.beat, tool('qa', COPY.qualityCheck, COPY.qualityScope, 'run', COPY.readingSentences)),
  s(WAIT.work, tool('qa', COPY.qualityCheck, COPY.qualityScope, 'ok', COPY.qualityCount)),
  s(WAIT.beat, agent(QUALITY_MD)),
  s(WAIT.quick, tool('qa', COPY.qualityCheck, COPY.qualityScope, 'ok', COPY.qualityApplied)),
  s(WAIT.beat, agent(COPY.designNext)),
]
const ph4Quality: Step[] = [...ph4Check, ...ph4Design]
const ph5: Step[] = [
  s(WAIT.quick, status(COPY.organizing)),
  s(WAIT.beat, tool('design', COPY.applyDesign, COPY.modern, 'ok', COPY.designShape)),
  s(WAIT.beat, tool('photo', COPY.profilePhoto, COPY.myProfile, 'ok', COPY.photoPlacement)),
  s(WAIT.beat, tool('save', COPY.pushProfile, COPY.myProfile, 'run', COPY.savingProfile)),
  s(WAIT.quick, status(COPY.savingProfile)),
  s(HOLD, tool('save', COPY.pushProfile, COPY.myProfile, 'ok', COPY.saved)),
]
const ph2xApproach: Step[] = [
  s(WAIT.quick, status(COPY.dissecting)),
  s(WAIT.beat, tool('jd', COPY.analyzePosting, MOA, 'run', COPY.pullingRequiredStack)),
  s(WAIT.tool, tool('jd', COPY.analyzePosting, MOA, 'ok', COPY.requiredStack)),
  s(WAIT.pause, agent(COPY.pickDirection)),
  ask(numbered('ph2x-approach', COPY.experienceHow, [COPY.makeBottleneck, COPY.preventProblem, COPY.stop])),
]
const ph2xLevel: Step[] = [
  ask(numbered('ph2x-level', COPY.bottleneckLevel, [COPY.lightLimit, COPY.midLimit, COPY.strongLimit, COPY.stop], 1)),
]
const noPosting: Step[] = [
  s(WAIT.beat, tool('resume', COPY.readResume, RESUME, 'ok', COPY.resumeSummary)),
  ...say(COPY.whichPosting),
]
const PREVENT = [COPY.preventPerformance, COPY.preventSecurity, COPY.preventScale, COPY.preventStability, COPY.preventMaintenance, COPY.preventIntegrity, COPY.stop]
const ph2xPrevent: Step[] = [
  ask(choiceSurface('ph2x-prevent', COPY.preventAsk, PREVENT, { multiple: true })),
]
const ph2xBlueprints: Step[] = [
  s(WAIT.quick, status(COPY.planning)),
  s(WAIT.beat, tool('check', COPY.verifyDirection, COPY.fiveCriteria, 'run', COPY.checkingRelevance)),
  s(WAIT.work, tool('check', COPY.verifyDirection, COPY.fiveCriteria, 'ok', COPY.verifyPassed)),
  s(WAIT.beat, agent(COPY.blueprintsMade)),
  s(WAIT.beat, surface('plan-strategy', 'plan:blueprints')),
  ask(choiceSurface('ph2x-bp', COPY.blueprintAsk, [COPY.bpRetryQueue, COPY.bpParallelBatch, COPY.bpOutbox, COPY.bpRateLimiter, COPY.stop], { submit: COPY.build })),
]

const applyRun: Step[] = [
  s(WAIT.quick, status(COPY.preparingApply)),
  s(WAIT.beat, tool('save', COPY.saveToDocs, undefined, 'run', COPY.saving)),
  s(WAIT.save, tool('save', COPY.saveToDocs, undefined, 'ok')),
  s(WAIT.beat, tool('apply', COPY.apply, MOA, 'wait', COPY.awaitingConfirm)),
  ask(confirmSurface('apply', COPY.applyAsk(MOA), [COPY.apply, COPY.close])),
]

export const generic = (text: string): Step[] => [
  s(WAIT.quick, status(COPY.organizing)),
  s(WAIT.think, agent(COPY.genericIntro)),
  s(WAIT.beat, tool('req', COPY.sortRequest, text.length > SCRIPT.requestPreview ? `${text.slice(0, SCRIPT.requestPreview)}…` : text, 'run', COPY.splittingTasks)),
  s(WAIT.scan, tool('req', COPY.sortRequest, text.length > SCRIPT.requestPreview ? `${text.slice(0, SCRIPT.requestPreview)}…` : text, 'ok', COPY.tasksSplit)),
  ...say(COPY.genericDone),
]

export const PROFILE_CHANGE_ASK = 'change headline'
export const PROFILE_CHANGE_HEADLINE = COPY.profileChangeHeadline
export const PROFILE_CHANGE_REPLY = COPY.profileChangeReply
export const profileChangeRun = (changeId: string): Step[] => [
  s(WAIT.quick, status(COPY.editingProfile)),
  s(WAIT.pause, { ...tool('update_my_profile', COPY.editProfile, undefined, 'ok'), result: { headline: PROFILE_CHANGE_HEADLINE, changeId } }),
  ...say(PROFILE_CHANGE_REPLY),
]

export const next: MockNextSteps = {
  'tailor-apply': (c, l) => (c === 1 ? tailorDone(l) : [s(WAIT.quick, tool('edit', COPY.editResume, COPY.careerMoa, 'ok', COPY.leftAsIs)), ...say(COPY.editSkipped)]),
  'fail-choice': (c) =>
    c === 0 ? say(COPY.pastePostingAsk)
      : c === 1 ? tailorFit(TODO)
        : say(COPY.pickBookmark),
  ph0: (c) => (c === 0 ? ph0Input : c === 1 ? ph2xApproach : say(COPY.bye)),
  'ph0-input': () => ph0Start,
  'ph0-start': (c) => (c === 0 ? ph1 : c === 1 ? ph0Input : say(COPY.bye)),
  'ph1-fit': (c) => (c === 0 ? ph2 : c === 1 ? feedbackOnly : say(COPY.scoreOnlyReply)),
  feedback: (c) => (c === 0 ? ph2 : say(COPY.bye)),
  'start-document': (c) => (c === 0 ? say(COPY.resumeWhereStopped) : say(COPY.bye)),
  ph2: (c) => (c === 0 ? ph3 : c === 1 ? say(COPY.feedbackOnlyReply) : say(COPY.bye)),
  'ph3-boost': (c) =>
    c === 0
      ? [s(WAIT.pause, agent(COPY.boostMaxed)), done]
      : c === 1
        ? ph4Quality
        : say(COPY.bye),
  'ph4-design': (c) => (c === -1 ? say(COPY.bye) : [...ph5, ...finish(SCORE_CHANGE)]),
  'ph2x-verify': (c) => (c === 0 ? ph2xBlueprints : c === 1 ? ph2xApproach : say(COPY.bye)),
  'ph2x-approach': (c) => (c === 0 ? ph2xLevel : c === 1 ? ph2xPrevent : say(COPY.bye)),
  'ph2x-level': (c) => (c === 3 ? say(COPY.bye) : ph2xBlueprints),
  'ph2x-prevent': (c) => (c === 6 ? say(COPY.bye) : ph2xBlueprints),
  'ph2x-bp': (c) => (c === 4 ? say(COPY.bye) : say(COPY.projectPicked)),
  apply: (c) =>
    c === 0
      ? [s(WAIT.beat, tool('apply', COPY.apply, MOA, 'ok', COPY.applied)), ...say(COPY.appliedReply)]
      : [s(WAIT.beat, tool('apply', COPY.apply, MOA, 'ok', COPY.notApplied)), ...say(COPY.takeYourTime)],
}

export const verifyFail: Step[] = [
  s(WAIT.quick, status(COPY.verifying)),
  s(WAIT.beat, tool('check', COPY.verifyDirection, COPY.fiveCriteria, 'run', COPY.checkingRelevance)),
  s(WAIT.work, tool('check', COPY.verifyDirection, COPY.fiveCriteria, 'err')),
  s(WAIT.quick, { type: 'notice', text: COPY.verifyFailed } as unknown as Frame),
  ask(numbered('ph2x-verify', COPY.whatNext, [COPY.retry, COPY.changeDirection, COPY.stop])),
]
const autoPick: Step[] = [
  s(WAIT.beat, tool('jd', COPY.readPosting, MOA, 'ok', COPY.requirementCount)),
  s(WAIT.pause, agent(COPY.autoPickIntro)),
  s(WAIT.beat, status(COPY.writingCareer)),
  s(DWELL + WAIT.autoPickExtra, tool('pdf', COPY.makePdf, COPY.modernTemplate, 'ok', FILE_PAGE)),
  done,
]
const statesFile: Step[] = [s(WAIT.ask, surface('result', 'result-states')), done]
const appliedRecord: Step[] = [
  s(WAIT.beat, tool('apply', COPY.apply, MOA, 'run', EXT_FILE)),
  s(WAIT.save, tool('apply', COPY.apply, MOA, 'ok')),
  s(WAIT.beat, agent(COPY.appliedRecord)),
  done,
]
const awaitReply: Step[] = [
  s(WAIT.beat, tool('resume', COPY.readResume, RESUME, 'ok', COPY.resumeSummaryTiny)),
  s(WAIT.pause, agent(COPY.awaitReply)),
  done,
]
export const fail = (code: string, details?: Record<string, unknown>): Step[] => [s(WAIT.beat, { type: 'error', error: { code, message: code, ...(details ? { details } : {}) } })]

const held = (text: string): Step[] => [s(WAIT.quick, status(text)), s(HOLD, { type: 'done', operation: null })]
const statusSteps: Step[] = [...STATUS_STEPS.map((text, i) => s(i ? GATED_STEP : WAIT.quick, status(text))), s(GATED_STEP, { type: 'done', operation: null })]
const statusHelp: Step[] = [
  ask(numbered('st-help', COPY.motivationAsk, [COPY.productAngle, COPY.dataAngle, COPY.typeMyself])),
  awaitingDone,
]
const statusApprove: Step[] = [ask(pageReadSurface('st-approve', COPY.openCareersPage, COPY.openCareersAsk)), awaitingDone]

const TOKENS: Record<string, Step[]> = {
  'err-unavailable': fail('NOT_CONFIGURED'),
  'err-disconnect': fail('DISCONNECTED', { reason: COPY.disconnected }),
  'err-credit': fail('INSUFFICIENT_CREDITS'),
  'err-other': [s(WAIT.beat, agent(COPY.tailorIntro)), s(WAIT.beat, tool('resume', COPY.readResume, RESUME, 'ok', COPY.resumeSummary)), ...fail('UNKNOWN')],
  'ext-done': ext({}),
  'ext-nojob': ext({ todo: [COPY.readResume, COPY.findFixes, COPY.fixCareer, COPY.makeProfile], fileName: COPY.revisedFile }),
  'ext-nosave': ext({ saved: false }),
  'ext-ok': ext({ bare: true }),
  'ext-fail': ext({ saved: false, bare: true }),
  [COPY.promptUseResume]: ph0Input,
  'ph0-input': ph0Input,
  [COPY.promptInputs]: ph0Start,
  'ph0-start': ph0Start,
  'feedback only': feedbackOnly,
  'profile-done': [...profileCard(SCORE_CHANGE), done],
  [COPY.promptTailor]: ph2,
  ph2,
  [COPY.promptWrite]: ph3Writing,
  'ph3-write': ph3Writing,
  [COPY.promptClassic]: [...ph5, ...finish(SCORE_CHANGE)],
  ph5: [...ph5, ...finish(SCORE_CHANGE)],
  [COPY.promptMidLimit]: verifyFail,
  'verify-fail': verifyFail,
  'ph2x-blueprints': ph2xBlueprints,
  [COPY.promptBlueprints]: ph2xBlueprints,
  'profile-result': [...profileDone(WAIT.beat, SCORE_CHANGE), done],
  'ph1-free': ph1Plan('FREE'),
  'ph1-ultra': ph1Plan('ULTRA'),
  'ph1-ultra-open': ph1Plan('ULTRA', DWELL + WAIT.ultraOpenExtra),
  'auto-pick': autoPick,
  'no-posting': noPosting,
  'resume-doc': startDocument,
  'st-think': held(COPY.heldThinking),
  'st-work': held(COPY.heldWorking),
  'st-steps': statusSteps,
  'st-queue': held(COPY.heldQueue),
  'st-long': held(COPY.heldLong),
  'st-help': statusHelp,
  'st-approve': statusApprove,
  'tailor hold': [...tailorRead, ...tailorFit(TODO, -1, HOLD)],
  'states-file': statesFile,
  'states-apply': appliedRecord,
  analyze: ph1,
  boost: ph3Boost,
  'boost-stuck': [...ph3Boost.slice(0, -1), s(WAIT.pause, agent(COPY.boostStuck)), done],
  'boost-max': [...ph3Boost.slice(0, -1), s(WAIT.pause, agent(COPY.boostMaxed)), done],
  quality: after([...ph4Check, done], QUALITY_LATER),
  [COPY.promptQuality]: after([...ph4Check, done], QUALITY_LATER),
  design: ph4Design,
  [COPY.promptDesign]: ph4Design,
  'flow-history': [s(WAIT.quick, todo('todo', TODO, TODO.length)), done],
  'ph2x': ph2xApproach,
  [COPY.promptStart]: ph1,
  [COPY.promptFeedback]: feedbackOnly,
  [COPY.promptContinue]: ph3Boost,
  [COPY.promptExperience]: ph2xApproach,
}

const deadlineRun: Step[] = [
  s(WAIT.quick, status(COPY.checkingDeadlines)),
  s(WAIT.save, agent(COPY.deadlineList)),
  s(WAIT.beat, agent(COPY.deadlinePlan)),
  done,
]

export const pick = (text: string, interrupted: boolean, attachment?: string, intent?: string, run?: string): MockPicked | null => {
  const t = text.trim().toLowerCase()
  const token = TOKENS[run ?? t]
  if (token) return { steps: token }
  if (attachment && t !== COPY.promptFixDoc) return { steps: fileRun() }
  if (intent === 'fit') return { steps: ph1 }
  if (intent === 'deadline_postings') return { steps: deadlineRun }
  if (intent === 'boost') return { steps: ph3Boost }
  if (intent === 'experience') return { steps: ph2xApproach }
  if (MATCH.apply.test(t)) return { steps: applyRun }
  if (MATCH.save.test(t)) return { steps: [s(WAIT.beat, tool('save', COPY.saveToDocs, undefined, 'ok', COPY.savedToDocs)), done] }
  if (MATCH.fail.test(t)) return { steps: failRun, labels: TODO }
  if (MATCH.make.test(t)) return { steps: ph0 }
  if (MATCH.autoPick.test(t)) return { steps: autoPick }
  if (MATCH.awaitReply.test(t)) return { steps: awaitReply }
  if (interrupted) return null
  if (t === COPY.promptFixDoc) return { steps: fixDocRun, labels: TODO }
  if (MATCH.tailor.test(t)) return { steps: [...tailorRead, ...tailorFit(TODO)], labels: TODO }
  return { steps: generic(text) }
}
