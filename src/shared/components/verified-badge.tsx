import { View } from 'react-native'
import Badge from './badge'
import { VERIFIED_COMPANY, VERIFIED_GLYPH } from './constants'

const VerifiedBadge = ({ name }: { name: string }) => (
  <View accessible accessibilityLabel={`${name} ${VERIFIED_COMPANY}`}>
    <Badge label={name} verified glyph={VERIFIED_GLYPH} />
  </View>
)

export default VerifiedBadge
