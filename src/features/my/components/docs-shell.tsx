import { ScrollView } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { DocsShellProps } from '../types'
import { DOCS_SHELL_LAYOUT } from '../constants'

const DocsShell = ({ top = 0, onScroll, lead, children }: DocsShellProps) => (
  <ScrollView contentInsetAdjustmentBehavior="automatic" onScroll={onScroll} scrollEventThrottle={DOCS_SHELL_LAYOUT.scrollViewScrollEventThrottle} contentContainerStyle={styles.shell(top)}>
    {lead}
    {children}
  </ScrollView>
)

const styles = StyleSheet.create({
  shell: (top: number) => ({ flexGrow: 1, paddingTop: top }),
})

export default DocsShell
