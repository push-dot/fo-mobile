import { TextInput } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { GlassField, Icon } from '@/shared/components'
import { inputReset } from '@/shared/components/text-field-metrics'
import { fontFor, useColors } from '@/theme'
import { FOLLOWS_COPY, SEARCH_FIELD_HEIGHT, FOLLOW_SEARCH_FIELD_LAYOUT } from '../constants'
import type { FollowSearchFieldProps } from '../types'

const FollowSearchField = ({ value, onChange }: FollowSearchFieldProps) => {
  const c = useColors()
  return (
    <GlassField style={styles.search}>
      <Icon name="search" size={FOLLOW_SEARCH_FIELD_LAYOUT.searchIconSize} color="t3" />
      <TextInput
        accessibilityLabel={FOLLOWS_COPY.search}
        value={value}
        onChangeText={onChange}
        placeholder={FOLLOWS_COPY.search}
        placeholderTextColor={c.t4}
        style={styles.input}
      />
    </GlassField>
  )
}

const styles = StyleSheet.create((theme) => ({
  search: {
    marginHorizontal: theme.spacing[5],
    marginVertical: theme.spacing[2],
    height: SEARCH_FIELD_HEIGHT,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
  },
  input: {
    flex: 1,
    fontSize: theme.type.b2.fontSize,
    color: theme.colors.t1,
    ...inputReset,
    ...fontFor('400'),
  },
}))

export default FollowSearchField
