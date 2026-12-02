import { SvgAst } from 'react-native-svg'
import { LINE_ICONS, type IconName } from '@push/design-system'
import { useColors } from '@/theme'
import { astOf } from './icon-ast'
import { APP_ICONS } from './icon-paths'
import type { AppIconName , IconProps } from './types'
import { ICON_SIZE } from './constants'

const Icon = ({ name, size = ICON_SIZE, color = 't1', filled }: IconProps) => {
  const c = useColors()
  const resolved = (c as Record<string, string>)[color] ?? color
  const line = name in APP_ICONS ? APP_ICONS[name as AppIconName] : LINE_ICONS[name as IconName]
  const xml = filled ? line.replace('fill="none"', 'fill="currentColor"') : line
  return <SvgAst ast={astOf(xml)} override={{ width: size, height: size, color: resolved }} />
}

export default Icon
