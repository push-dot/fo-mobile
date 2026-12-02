import { StyleSheet } from 'react-native-unistyles'
import { Glass } from '@/shared/components'
import { HEADER_PILL } from '../../constants'
import type { HeaderPillGlassProps } from '../../types'

const HeaderPillGlass = ({ xl, height, children }: HeaderPillGlassProps) => <Glass style={styles.pill(xl, height)}>{children}</Glass>

const styles = StyleSheet.create(() => ({
  pill: (xl: boolean, height: number) => ({ alignSelf: 'center', maxWidth: xl ? HEADER_PILL.maxXl : HEADER_PILL.max, height, borderRadius: height / 2 }),
}))

export default HeaderPillGlass
