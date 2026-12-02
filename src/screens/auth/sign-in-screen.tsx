import { Platform, Pressable, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import {
  APPLE,
  APPLE_START,
  COMPACT_HEIGHT,
  DEV_TOKEN_LABEL,
  GITHUB,
  GITHUB_START,
  GOOGLE,
  GOOGLE_START,
  LOGO_LABEL,
  LOGO_SIZE,
  LOGO_SIZE_COMPACT,
  LOGO_TOP,
  LOGO_TOP_COMPACT,
  PHONE_START,
  ProviderButton,
  SIGN_IN_LAYOUT,
  SIGN_IN_TITLE,
  useAppleSignIn,
  useProviderSignIn,
} from '@/features/auth'
import { Mascot, Text } from '@/shared/components'
import { useColors } from '@/theme'

const SignInScreen = () => {
  const c = useColors()
  const insets = useSafeAreaInsets()
  const compact = useWindowDimensions().height < COMPACT_HEIGHT
  const apple = useAppleSignIn()
  const { busy, run, startPhone, devSignIn } = useProviderSignIn()
  const ios = Platform.OS === 'ios'

  return (
    <View style={styles.screen}>
      <View style={styles.hero(insets.top, compact)}>
        <View accessible accessibilityRole="image" accessibilityLabel={LOGO_LABEL} style={styles.logo}>
          <Mascot size={compact ? LOGO_SIZE_COMPACT : LOGO_SIZE} />
        </View>
        <Text accessibilityRole="header" v="h1" style={styles.title}>
          {SIGN_IN_TITLE}
        </Text>
      </View>

      <View style={styles.actions(insets.bottom)}>
        <ProviderButton label={GOOGLE_START} logo={GOOGLE} bg={ios ? c.fill : c.card} fg={c.t1} border={ios ? undefined : c.line} disabled={busy} onPress={() => run('google')} />
        {apple ? <ProviderButton label={APPLE_START} logo={APPLE} bg={c.t1} fg={c.bg} disabled={busy} onPress={() => run('apple')} /> : null}
        <ProviderButton label={GITHUB_START} logo={GITHUB} bg={c.t1} fg={c.bg} disabled={busy} onPress={() => run('github')} />
        <Pressable accessibilityRole="button" disabled={busy} onPress={startPhone} style={styles.phone}>
          <Text weight="600" color="t2">
            {PHONE_START}
          </Text>
        </Pressable>
        {devSignIn ? (
          <Pressable accessibilityRole="button" style={styles.dev} onPress={devSignIn}>
            <Text v="c1" weight="700" style={styles.devLabel}>
              {DEV_TOKEN_LABEL}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  hero: (top: number, compact: boolean) => ({
    marginTop: top + (compact ? LOGO_TOP_COMPACT : LOGO_TOP),
    alignItems: 'center',
    gap: theme.spacing[5],
    paddingHorizontal: SIGN_IN_LAYOUT.heroPadding,
  }),
  logo: { marginBottom: SIGN_IN_LAYOUT.logoGap },
  title: { fontSize: SIGN_IN_LAYOUT.titleSize, lineHeight: SIGN_IN_LAYOUT.titleLine, textAlign: 'center' },
  actions: (bottom: number) => ({ position: 'absolute', left: SIGN_IN_LAYOUT.actionsSide, right: SIGN_IN_LAYOUT.actionsSide, bottom: bottom + SIGN_IN_LAYOUT.actionsBottom, gap: theme.spacing[3] }),
  phone: { alignSelf: 'center', minHeight: SIGN_IN_LAYOUT.phoneHeight, paddingHorizontal: theme.spacing[4], justifyContent: 'center' },
  dev: { position: 'absolute', top: '100%', left: 0, right: 0, minHeight: SIGN_IN_LAYOUT.phoneHeight, alignItems: 'center', justifyContent: 'center' },
  devLabel: { color: 'transparent' },
}))

export default SignInScreen
