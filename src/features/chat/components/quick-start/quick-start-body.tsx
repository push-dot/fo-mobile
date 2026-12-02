import { router } from 'expo-router'
import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { SegmentedControl, Text } from '@/shared/components'
import { displayName } from '@/shared/utils'
import { useChatDocs, useHubProfileId, useQuickStart } from '../../api/hooks'
import { useCopiedLink, useStartChat } from '../../hooks'
import { ALL_DESCRIPTION_TOP, CALENDAR_TASKS, QS_COPY } from '../../constants'
import type { QsDocChoice, QsLayoutView, QuickStartBodyProps, QsItem } from '../../types'
import { initialPicks, startLink } from '../../utils/quick-start-data'
import { actionLabelOf, docOptions, initialDoc, itemRowParts, jobLabel, pickedItems, resolveDoc, segmentItems, toggleSelection } from '../../utils/quick-start-form'
import { startQuickStart } from '../../utils/quick-start-start'
import { quickStartAllPath } from '@/shared/navigation/routes'
import DocField from './doc-field'
import PickerRow from './picker-row'
import QuickStartFrame from './quick-start-frame'
import QuickStartLayout from './quick-start-layout'

const QuickStartBody = ({ qs, onClose, all }: QuickStartBodyProps) => {
  const start = useStartChat()
  const q = useQuickStart(qs.key)
  const docs = useChatDocs(!!qs.docLabel)
  const d = q.data
  const [seg, setSeg] = useState(0)
  const [sel, setSel] = useState<string[]>([])
  const [url, setUrl] = useState('')
  const clip = useCopiedLink(qs.layout === 'link')
  const [chips, setChips] = useState<string[]>([])
  const [option, setOption] = useState(true)
  const [doc, setDoc] = useState<QsDocChoice>()
  const [pickingDoc, setPickingDoc] = useState(!!all)
  const [pickingJob, setPickingJob] = useState(false)
  const [task, setTask] = useState(0)
  const [custom, setCustom] = useState('')

  const [seen, setSeen] = useState(d)
  if (d && d !== seen) {
    setSeen(d)
    setSel(initialPicks(qs, d.items))
    setChips(d.chips ?? [])
    setDoc(initialDoc(qs, d))
  }

  const visible = segmentItems(d?.items, seg)
  const picked = pickedItems(qs.layout, d?.items, sel)
  const hubId = useHubProfileId(!!qs.docLabel || !!qs.readsHub)
  const docList = docOptions(docs.data)
  const chosen = resolveDoc(docList, doc, hubId.data)
  const input = { picked, url: startLink(url, clip), chips, option, doc: chosen.name && displayName(chosen.name), documentId: chosen.documentId, task: CALENDAR_TASKS[task]!, custom }

  const go = (override?: QsItem) => {
    const r = startQuickStart(qs, override ? { ...input, picked: [override] } : input)
    if (!r) return
    onClose()
    void start(r)
  }

  const toggle = (id: string) => setSel((cur) => toggleSelection(cur, id, qs.multi))
  const isOn = (id: string) => sel.includes(id)
  const typing = custom.trim() !== ''
  const actionLabel = actionLabelOf(qs, task, picked.length)
  const action = actionLabel ? { label: actionLabel, onPress: () => go(), disabled: !d || !startQuickStart(qs, input) } : undefined
  const job = qs.listLabel ? picked[0] : undefined
  const showJob = !!job && !all && !qs.openList
  const listOpen = all || !job || pickingJob || !!qs.openList
  const seeAll = all ? undefined : () => router.replace(quickStartAllPath(qs.key))
  const docField = qs.docLabel ? (
    <DocField
      label={qs.docLabel}
      doc={chosen.name}
      docId={chosen.pickedId}
      picking={pickingDoc}
      docs={docList}
      onToggle={() => setPickingDoc((v) => !v)}
      onPick={(x) => (setDoc({ id: x.id, name: x.fileName }), setPickingDoc(false))}
      onSeeAll={seeAll}
    />
  ) : null

  const view: QsLayoutView | undefined = d && {
    qs,
    all,
    url,
    setUrl,
    clip,
    chips,
    setChips,
    option,
    setOption,
    items: d.items,
    visible,
    empty: d.empty?.[seg],
    task,
    setTask,
    custom,
    setCustom,
    listOpen,
    isOn,
    isCardOn: (id) => !typing && isOn(id),
    onCardPick: (id) => (setCustom(''), toggle(id)),
    onRowPress: itemRowParts(qs.layout).sendsOnPress ? (it) => go(it) : (it) => (toggle(it.id), setPickingJob(false)),
    onSeeAll: seeAll,
  }

  return (
    <QuickStartFrame qs={qs} all={all} action={action} onClose={onClose}>
      {!d || !view ? (
        <Text v="b2" color="t3" style={styles.loading}>
          {q.isError ? QS_COPY.loadFailed : QS_COPY.loading}
        </Text>
      ) : (
        <>
          {all && qs.description ? (
            <Text v="b2" color="t3" style={styles.allDescription}>
              {qs.description}
            </Text>
          ) : null}
          <QuickStartLayout slot="top" view={view} />
          {qs.listLabel && (docField || showJob) ? (
            <View style={styles.pickers}>
              {docField}
              {showJob ? <PickerRow label={qs.listLabel} value={jobLabel(job)} onPress={() => setPickingJob((v) => !v)} /> : null}
            </View>
          ) : null}
          {d.segments && (!qs.listLabel || listOpen) ? (
            <SegmentedControl items={d.segments.map((label, i) => ({ key: String(i), label }))} value={String(seg)} onChange={(k) => setSeg(Number(k))} slim={!all} />
          ) : null}
          <QuickStartLayout slot="body" view={view} />
        </>
      )}
    </QuickStartFrame>
  )
}

const styles = StyleSheet.create((theme) => ({
  loading: { paddingVertical: theme.spacing[6], textAlign: 'center' },
  allDescription: { marginTop: ALL_DESCRIPTION_TOP },
  pickers: { gap: theme.spacing[2] },
}))

export default QuickStartBody
