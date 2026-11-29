import { View, type LayoutChangeEvent } from 'react-native'
import { SheetScroll, Text, TextField } from '../../../shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { PROPOSAL_MAX } from '../constants'
import Avatar from './avatar'

type Props = {
  name: string
  subtitle: string
  message: string
  maxHeight: number
  onScrollLayout: (e: LayoutChangeEvent) => void
  error: string | null
  onMessage: (message: string) => void
  onError: (message: string | null) => void
}

const ProposalSheet = ({ name, subtitle, message, error, maxHeight, onScrollLayout, onMessage, onError }: Props) => {
  return (
    <View style={styles.sheet}>
      <Text v="h2" accessibilityRole="header">
        제안하기
      </Text>
      <SheetScroll style={styles.scroll(maxHeight)} onLayout={onScrollLayout} contentContainerStyle={styles.sheet} keyboardShouldPersistTaps="handled" keyboardDismissMode="interactive">
      <View style={styles.to}>
        <Avatar name={name} size={44} />
        <View style={styles.flex}>
          <Text v="b1" weight="700">
            {name} 님에게
          </Text>
          <Text v="c1" color="t3">
            {subtitle}
          </Text>
        </View>
      </View>
      <TextField
        label="메시지"
        accessibilityLabel="메시지"
        multiline
        max={PROPOSAL_MAX}
        value={message}
        onChangeText={(t) => {
          onMessage(t)
          onError(null)
        }}
        placeholder="어떤 이야기를 나누고 싶은지 적어 주세요"
      />
      <Text v="c1" color="t3">
        제안은 {name} 님의 알림과 메시지함으로 전달돼요.
      </Text>
      {error ? (
        <Text v="c1" color="red" accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
      </SheetScroll>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  sheet: { gap: 14 },
  scroll: (maxHeight: number) => ({ maxHeight }),
  to: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  flex: { flex: 1 },
}))

export default ProposalSheet
