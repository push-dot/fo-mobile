import { useWindowDimensions, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { paperShadow, spacing } from '@/theme'
import { PAPER_A4_RATIO, PAPER_CAREER_BARS, PAPER_LINE, PAPER_PAD_X, PAPER_PAD_Y, PAPER_PAGE, PAPER_PAGE_GAP, PAPER_PAGE_INSET, PAPER_PAGE_TOP, PAPER_PROJECT_BARS, PAPER_SHEET, PREVIEW_HEADINGS, RESUME_PAPER_LAYOUT } from '../constants'
import type { ResumePaperProps } from '../types'
import { extraPageCount, previewBullets, previewContact, previewLabel, previewPeriod } from '../utils'
import PaperBars from './paper-bars'
import PaperHeading from './paper-heading'

const ResumePaper = ({ d }: ResumePaperProps) => {
  const p = d.profile
  const a4 = useWindowDimensions().width * PAPER_A4_RATIO
  return (
    <View style={styles.pages}>
      <View accessibilityLabel={previewLabel(p.displayName)} style={styles.firstPage(a4)}>
        <Text v="h3" weight="800" style={styles.name}>
          {p.displayName}
        </Text>
        <Text v="c1" weight="400" style={styles.contact}>
          {previewContact(d.email, d.links)}
        </Text>
        <Text v="b2" weight="400" style={styles.intro}>
          {p.intro}
        </Text>
        <PaperHeading title={PREVIEW_HEADINGS[0]} />
        {p.careers.map((cr, i) => (
          <View key={`${cr.company}-${cr.startedOn}`} style={[styles.career, i > 0 && styles.careerNext]}>
            <Text v="b2" weight="700" style={styles.careerTitle}>
              {cr.company} · {cr.role}{' '}
              <Text v="b2" weight="500" style={styles.careerPeriod}>
                {previewPeriod(cr.startedOn, cr.endedOn)}
              </Text>
            </Text>
            {cr.description ? (
              <Text v="b2" weight="400" style={styles.careerBody}>
                {previewBullets(cr.description)}
              </Text>
            ) : (
              <PaperBars widths={PAPER_CAREER_BARS} />
            )}
          </View>
        ))}
        <PaperHeading title={PREVIEW_HEADINGS[1]} />
        {d.projects?.length ? (
          d.projects.map((project) => (
            <Text key={project} v="c1" weight="400" style={styles.small}>
              {project}
            </Text>
          ))
        ) : (
          <PaperBars widths={PAPER_PROJECT_BARS} />
        )}
        <PaperHeading title={PREVIEW_HEADINGS[2]} />
        <Text v="c1" weight="400" style={styles.small}>
          {p.skills.join(' · ')}
        </Text>
      </View>
      {Array.from({ length: extraPageCount(d.pageCount) }, (_, i) => (
        <View key={i} style={styles.extraPage(a4)} />
      ))}
    </View>
  )
}

const styles = StyleSheet.create(() => ({
  pages: { marginHorizontal: PAPER_PAGE_INSET, marginTop: PAPER_PAGE_TOP, gap: PAPER_PAGE_GAP },
  firstPage: (a4: number) => ({ ...PAPER_PAGE, minHeight: a4, boxShadow: paperShadow.lifted, paddingVertical: PAPER_PAD_Y, paddingHorizontal: PAPER_PAD_X, gap: spacing[2] }),
  name: { color: PAPER_SHEET.t1, fontSize: RESUME_PAPER_LAYOUT.nameFontSize, lineHeight: PAPER_LINE.name },
  contact: { color: PAPER_SHEET.t3, lineHeight: PAPER_LINE.small },
  intro: { color: PAPER_SHEET.t2, fontSize: RESUME_PAPER_LAYOUT.introFontSize, lineHeight: PAPER_LINE.intro },
  career: { gap: spacing[2], marginTop: 0 },
  careerNext: { marginTop: RESUME_PAPER_LAYOUT.careerNextMarginTop },
  careerTitle: { color: PAPER_SHEET.t1, fontSize: RESUME_PAPER_LAYOUT.careerTitleFontSize, lineHeight: PAPER_LINE.title },
  careerPeriod: { color: PAPER_SHEET.t3, fontSize: RESUME_PAPER_LAYOUT.careerPeriodFontSize },
  careerBody: { color: PAPER_SHEET.t2, fontSize: RESUME_PAPER_LAYOUT.careerBodyFontSize, lineHeight: PAPER_LINE.bullet },
  small: { color: PAPER_SHEET.t2, lineHeight: PAPER_LINE.small },
  extraPage: (a4: number) => ({ ...PAPER_PAGE, height: a4, boxShadow: paperShadow.ring }),
}))

export default ResumePaper
