import { Keyboard, Pressable, View } from 'react-native'
import { router } from 'expo-router'
import { StyleSheet } from 'react-native-unistyles'
import { FIELD_GAP, PHONE_BODY, PHONE_TITLE, PhoneField, SEND_CODE, SIGN_IN_LAYOUT, usePhoneEntry } from '@/features/auth'
import { Button, CtaBar, Text, HeaderSpacer, NativeTopBar } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'

const PhoneScreen = () => {
  const keyboard = useKeyboardHeight()
  const phone = usePhoneEntry()

  return (
    <Pressable accessible={false} onPress={Keyboard.dismiss} style={styles.screen}>
      <NativeTopBar onBack={() => router.back()} />
      <HeaderSpacer />
      <Pressable accessible={false} onPress={Keyboard.dismiss} style={styles.body}>
        <Text accessibilityRole="header" v="h1" style={styles.title}>
          {PHONE_TITLE}
        </Text>
        <Text v="b2" color="t2" style={styles.subtitle}>
          {PHONE_BODY}
        </Text>
        <View style={styles.field}>
          <PhoneField value={phone.display} onChange={phone.onChange} />
        </View>
        {phone.error ? (
          <Text v="c1" color="red" accessibilityRole="alert" style={styles.error}>
            {phone.error}
          </Text>
        ) : null}
      </Pressable>
      <CtaBar lift={keyboard}>
        <Button label={SEND_CODE} disabled={!phone.canSend} onPress={phone.send} style={styles.flex} />
      </CtaBar>
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  body: { paddingHorizontal: theme.spacing[6], paddingTop: theme.spacing[3] },
  title: { fontSize: SIGN_IN_LAYOUT.titleSize, lineHeight: SIGN_IN_LAYOUT.titleLine },
  subtitle: { marginTop: theme.spacing[2] },
  field: { marginTop: FIELD_GAP },
  error: { marginTop: theme.spacing[3] },
  flex: { flex: 1 },
}))

export default PhoneScreen
