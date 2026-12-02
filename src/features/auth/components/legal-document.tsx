import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { LEGAL_LAYOUT } from '../constants'
import { legalSubtitle } from '../utils/legal'
import LegalBlock from './legal-block'
import type { LegalDocumentProps } from '../types'

const LegalDocument = ({ document }: LegalDocumentProps) => (
  <>
    <View style={styles.heading}>
      <Text accessibilityRole="header" v="h1" style={styles.title}>
        {document.title}
      </Text>
      <Text v="c1" color="t3">
        {legalSubtitle(document)}
      </Text>
    </View>
    {document.intro.map((block, index) => (
      <LegalBlock key={index} block={block} />
    ))}
    {document.articles.map((article) => (
      <View key={article.heading} style={styles.article}>
        <Text v="h3" accessibilityRole="header">
          {article.heading}
        </Text>
        {article.blocks.map((block, index) => (
          <LegalBlock key={index} block={block} />
        ))}
      </View>
    ))}
  </>
)

const styles = StyleSheet.create((theme) => ({
  heading: { gap: LEGAL_LAYOUT.titleGap },
  title: { fontSize: LEGAL_LAYOUT.titleSize, lineHeight: LEGAL_LAYOUT.titleLine },
  article: { gap: theme.spacing[2] },
}))

export default LegalDocument
