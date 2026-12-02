import { spacing } from '@/theme/tokens'
import { HEADER_INSET } from '../constants'

export const headerInset = (ios: boolean, nav: boolean) => (nav ? (ios ? HEADER_INSET.ios : HEADER_INSET.android) : spacing[5])
