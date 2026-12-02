import { Pressable, View } from 'react-native'
import { SvgXml } from 'react-native-svg'
import { Text } from '@/shared/components'
import { StyleSheet } from 'react-native-unistyles'
import { PROVIDER_BUTTON } from '../constants'
import type { ProviderButtonProps } from '../types'

const ProviderButton = ({
  label,
  logo,
  bg,
  fg,
  border,
  disabled,
  onPress,
}: ProviderButtonProps) => (
  <Pressable
    accessibilityRole="button"
    accessibilityState={{ disabled }}
    disabled={disabled}
    onPress={onPress}
    style={({ pressed }) => styles.press(disabled, pressed)}
  >
    <View style={styles.button(bg, border)}>
      <SvgXml xml={logo} width={PROVIDER_BUTTON.logo} height={PROVIDER_BUTTON.logo} color={fg} />
      <Text v="h3" style={styles.label(fg)}>
        {label}
      </Text>
    </View>
  </Pressable>
)

const styles = StyleSheet.create((theme) => ({
  press: (disabled: boolean, pressed: boolean) => ({ opacity: disabled ? PROVIDER_BUTTON.disabledOpacity : 1, transform: [{ scale: pressed ? PROVIDER_BUTTON.pressedScale : 1 }] }),
  button: (bg: string, border?: string) => ({
    height: PROVIDER_BUTTON.height,
    borderRadius: theme.platform.buttonRadius,
    backgroundColor: bg,
    borderWidth: border ? 1 : 0,
    borderColor: border,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    paddingLeft: PROVIDER_BUTTON.paddingLeft,
    gap: PROVIDER_BUTTON.gap,
  }),
  label: (fg: string) => ({ color: fg }),
}))

export default ProviderButton
