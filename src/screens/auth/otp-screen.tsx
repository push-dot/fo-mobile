import { Keyboard, Platform, Pressable, View } from 'react-native'
import { router } from 'expo-router'
import { StyleSheet } from 'react-native-unistyles'
import {
  BLOCKED_OPACITY,
  CHANGE_NUMBER,
  CONFIRM,
  FIELD_GAP,
  OTP_NOTICE,
  OTP_SENT_PARTS,
  OTP_TITLE,
  OtpBoxes,
  OtpCells,
  RESEND_CODE,
  SIGN_IN_LAYOUT,
  STATUS_TIGHT,
  TOO_MANY_BODY,
  TOO_MANY_TITLE,
  countdownLabel,
  otpResendSlot,
  useOtpVerification,
} from '@/features/auth'
import { Button, CtaBar, Text, HeaderSpacer, NativeTopBar } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import { OTP_SCREEN_LAYOUT } from './constants'

const OtpScreen = () => {
  const keyboard = useKeyboardHeight()
  const otp = useOtpVerification()
  const notice = otp.otpError ? OTP_NOTICE[otp.otpError] : otp.error
  const ios = Platform.OS === 'ios'

  if (!otp.ready) return null

  if (otp.blocked) {
    return (
      <View style={styles.screen}>
        <NativeTopBar onBack={() => router.back()} />
        <HeaderSpacer />
        <View style={styles.body}>
          <Text accessibilityRole="header" v="h1" style={styles.title}>
            {TOO_MANY_TITLE}
          </Text>
          <Text v="b2" color="t2" style={styles.subtitle}>
            {TOO_MANY_BODY}
          </Text>
          <View style={[styles.cells, styles.cellsBlocked]}>
            <OtpBoxes value="" active={null} />
          </View>
        </View>
        <CtaBar>
          <Button label={RESEND_CODE} disabled={otp.busy} onPress={otp.resend} style={styles.flex} />
        </CtaBar>
      </View>
    )
  }

  const status =
    otpResendSlot(otp.remaining) === 'countdown' ? (
      <Text v="c1" weight="600" color="t2" style={styles.countdown}>
        {countdownLabel(otp.remaining)}
      </Text>
    ) : (
      <Pressable accessibilityRole="button" disabled={otp.busy} onPress={otp.resend} style={styles.flex}>
        <Text v="c1" weight="700" color="acText">
          {RESEND_CODE}
        </Text>
      </Pressable>
    )

  return (
    <Pressable accessible={false} onPress={Keyboard.dismiss} style={styles.screen}>
      <NativeTopBar onBack={() => router.back()} />
      <HeaderSpacer />
      <Pressable accessible={false} onPress={Keyboard.dismiss} style={styles.body}>
        <Text accessibilityRole="header" v="h1" style={styles.title}>
          {OTP_TITLE}
        </Text>
        <Text v="b2" color="t2" style={styles.subtitle}>
          {OTP_SENT_PARTS[0]}
          <Text v="b2" weight="700" style={styles.tabular}>
            {otp.display}
          </Text>
          {OTP_SENT_PARTS[1]}
        </Text>
        <View style={styles.cells}>
          <OtpCells value={otp.code} error={otp.otpError === 'invalid'} onChange={otp.onCode} />
        </View>
        {notice && ios ? (
          <Text v="c1" color="red" accessibilityRole="alert" style={styles.notice}>
            {notice}
          </Text>
        ) : null}
        <View style={[styles.statusRow, notice && ios && styles.statusRowTight]}>
          {notice && !ios ? (
            <Text v="c1" weight="600" color="red" accessibilityRole="alert" style={styles.flex}>
              {notice}
            </Text>
          ) : (
            status
          )}
          <Pressable accessibilityRole="button" onPress={() => router.back()} hitSlop={OTP_SCREEN_LAYOUT.pressableHitSlop}>
            <Text v="c1" weight="600" color="t2">
              {CHANGE_NUMBER}
            </Text>
          </Pressable>
        </View>
      </Pressable>
      <CtaBar lift={keyboard}>
        {otp.otpError === 'expired' ? (
          <Button label={RESEND_CODE} disabled={otp.busy} onPress={otp.resend} style={styles.flex} />
        ) : (
          <Button label={CONFIRM} disabled={!otp.canConfirm} onPress={otp.confirm} style={styles.flex} />
        )}
      </CtaBar>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  body: { paddingHorizontal: theme.spacing[6], paddingTop: theme.spacing[3] },
  title: { fontSize: SIGN_IN_LAYOUT.titleSize, lineHeight: SIGN_IN_LAYOUT.titleLine },
  subtitle: { marginTop: theme.spacing[2] },
  cells: { marginTop: FIELD_GAP },
  cellsBlocked: { opacity: BLOCKED_OPACITY },
  tabular: { fontVariant: ['tabular-nums'] },
  countdown: { flex: 1, fontVariant: ['tabular-nums'] },
  notice: { marginTop: theme.spacing[4] },
  statusRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], marginTop: theme.spacing[4] },
  statusRowTight: { marginTop: STATUS_TIGHT },
  flex: { flex: 1 },
}))

export default OtpScreen
