import { BlurView } from 'expo-blur'
import { useThemeMode } from '@/theme'
import type { BlurProps } from './types'

const Blur = ({ intensity, style }: BlurProps) => (
  <BlurView intensity={intensity} tint={useThemeMode()} style={style} />
)

export default Blur
