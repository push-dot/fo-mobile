import { View } from 'react-native'
import { Badge } from '@/shared/components'
import { VERIFIED_COMPANY, VERIFIED_GLYPH } from '../constants'
import type { VerifiedBadgeProps } from '../types'

const VerifiedBadge = ({ name }: VerifiedBadgeProps) => (
  <View accessible accessibilityLabel={`${name} ${VERIFIED_COMPANY}`}>
    <Badge label={name} verified glyph={VERIFIED_GLYPH} />
  </View>
)

export default VerifiedBadge
