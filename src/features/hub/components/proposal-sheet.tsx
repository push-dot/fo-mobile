import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Avatar, SheetScroll, Text, TextField } from '@/shared/components'
import { givenName } from '@/shared/utils'
import { PROPOSAL_AVATAR, PROPOSAL_MAX, PROPOSAL_MESSAGE, PROPOSAL_PLACEHOLDER, PROPOSAL_TITLE, PROPOSAL_TO_SUFFIX, PROPOSAL_SHEET_LAYOUT } from '../constants'
import type { ProposalSheetProps } from '../types'

const ProposalSheet = ({ name, subtitle, message, error, maxHeight, onScrollLayout, onMessage, onError }: ProposalSheetProps) => (
  <View style={styles.sheet}>
    <Text v="h2" accessibilityRole="header">
      {PROPOSAL_TITLE}
    </Text>
    <SheetScroll style={styles.scroll(maxHeight)} onLayout={onScrollLayout} contentContainerStyle={styles.sheet} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive">
      <View style={styles.to}>
        <Avatar initial={givenName(name)} size={PROPOSAL_AVATAR} />
        <View style={styles.flex}>
          <Text v="b1" weight="700">
            {name}
            {PROPOSAL_TO_SUFFIX}
          </Text>
          <Text v="c1" color="t3">
            {subtitle}
          </Text>
        </View>
      </View>
      <TextField
        label={PROPOSAL_MESSAGE}
        accessibilityLabel={PROPOSAL_MESSAGE}
        multiline
        max={PROPOSAL_MAX}
        value={message}
        onChangeText={(t) => {
          onMessage(t)
          onError(null)
        }}
        placeholder={PROPOSAL_PLACEHOLDER}
      />
      {error ? (
        <Text v="c1" color="red" accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
    </SheetScroll>
  </View>
)

const styles = StyleSheet.create((theme) => ({
  sheet: { gap: PROPOSAL_SHEET_LAYOUT.sheetGap },
  scroll: (maxHeight: number) => ({ maxHeight }),
  to: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  flex: { flex: 1 },
}))

export default ProposalSheet
