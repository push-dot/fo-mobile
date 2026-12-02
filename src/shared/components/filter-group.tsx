import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import SheetHead from './sheet-head'
import Text from './text'
import type { FilterGroupProps } from './types'

const FilterGroup = ({ title, caption = false, children }: FilterGroupProps) => {
  const ios = Platform.OS === 'ios'
  styles.useVariants({ caption })
  const heading = caption ? (
    <Text v="c1" color="t3">
      {title}
    </Text>
  ) : (
    <Text v="b2" weight="700">
      {title}
    </Text>
  )
  return (
    <View style={ios ? styles.groupIos : styles.group}>
      {title ? ios ? <SheetHead>{title}</SheetHead> : heading : null}
      <View style={styles.chips}>{children}</View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  group: { variants: { caption: { true: { gap: theme.spacing[2] }, false: { gap: theme.spacing[3] } } } },
  groupIos: { gap: 0 },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing[2], variants: { caption: { true: { alignItems: 'center' }, false: {} } } },
}))

export default FilterGroup
