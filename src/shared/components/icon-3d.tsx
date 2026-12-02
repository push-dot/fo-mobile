import { SvgAst } from 'react-native-svg'
import { ICONS_3D } from '@push/design-system'
import { astOf } from './icon-ast'
import type { Icon3DProps } from './types'
import { ICON_3D_SIZE } from './constants'

const Icon3D = ({ name, size = ICON_3D_SIZE }: Icon3DProps) => <SvgAst ast={astOf(ICONS_3D[name])} override={{ width: size, height: size }} />

export default Icon3D
