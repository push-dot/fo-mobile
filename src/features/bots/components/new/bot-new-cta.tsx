import { StyleSheet } from 'react-native-unistyles'
import { GlassPressable, Spinner, Text } from '@/shared/components'
import { onAccent, type } from '@/theme'
import { NEW_CTA, NEW_CTA_XL, NEW_CTA_FONT_XL, NEW_CTA_CREATING_DIM, BOT_NEW_CTA_LAYOUT } from '../../constants'
import type { BotNewCtaProps } from '../../types'

const BotNewCta = ({ label, onPress, busy, enabled, xl }: BotNewCtaProps) => (
  <GlassPressable
    accessibilityRole="button"
    accessibilityState={{ disabled: !enabled || !!busy, busy: !!busy }}
    glass={false}
    fill={enabled ? 'ac' : 'fill2'}
    pressedFill="acPress"
    onPress={!enabled || busy ? undefined : onPress}
    contentStyle={busy ? styles.ctaBusyContent : undefined}
    style={[styles.cta, xl && styles.ctaXl, busy && styles.ctaBusy]}
  >
    {busy ? <Spinner size={BOT_NEW_CTA_LAYOUT.spinnerSize} color="onFill" /> : null}
    <Text weight="700" numberOfLines={1} allowFontScaling={!xl} style={[styles.ctaLabel, !enabled && styles.ctaLabelOff, xl && styles.ctaLabelXl]}>
      {label}
    </Text>
  </GlassPressable>
)

const styles = StyleSheet.create((theme) => ({
  cta: { minHeight: NEW_CTA, borderRadius: theme.platform.buttonRadius, opacity: 1 },
  ctaXl: { minHeight: NEW_CTA_XL },
  ctaBusy: { opacity: NEW_CTA_CREATING_DIM },
  ctaBusyContent: { gap: theme.spacing[2] },
  ctaLabel: { flexShrink: 1, color: onAccent, fontSize: type.button.fontSize, lineHeight: type.button.lineHeight },
  ctaLabelOff: { color: theme.colors.t3 },
  ctaLabelXl: { fontSize: NEW_CTA_FONT_XL, lineHeight: BOT_NEW_CTA_LAYOUT.ctaLabelXlLineHeight },
}))

export default BotNewCta
