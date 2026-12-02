import { ScrollView } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { ChipRowProps } from './types'

const ChipRow = ({ children, paddingTop = 0, paddingBottom = 0 }: ChipRowProps) => (
  <ScrollView
    horizontal
    showsHorizontalScrollIndicator={false}
    style={styles.scroll}
    contentContainerStyle={styles.content(paddingTop, paddingBottom)}
  >
    {children}
  </ScrollView>
)

const styles = StyleSheet.create((theme) => ({
  scroll: { flexGrow: 0 },
  content: (paddingTop: number, paddingBottom: number) => ({ gap: theme.spacing[2], paddingHorizontal: theme.spacing[5], paddingTop, paddingBottom }),
}))

export default ChipRow
