import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { BUSINESS_LINES, BUSINESS_TITLE, BUSINESS_INFO_LAYOUT } from '../constants'

const BusinessInfo = () =>
  BUSINESS_LINES.length === 0 ? null : (
    <View accessibilityLabel={BUSINESS_TITLE} style={styles.business}>
      <Text v="c1" weight="700" color="t3">
        {BUSINESS_TITLE}
      </Text>
      {BUSINESS_LINES.map((line) => (
        <Text key={line} v="c1" color="t3" selectable>
          {line}
        </Text>
      ))}
    </View>
  )

const styles = StyleSheet.create({ business: { gap: BUSINESS_INFO_LAYOUT.businessGap } })

export default BusinessInfo
