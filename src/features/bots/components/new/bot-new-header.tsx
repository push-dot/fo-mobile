import { Platform, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { GlassButton, Text } from '@/shared/components'
import { BACK_LABEL, CLOSE_LABEL, DELETE_ROW, NEW_FIELD, SHEET_TITLE, BOT_NEW_HEADER_LAYOUT, ACTION_ICON } from '../../constants'
import type { BotNewHeaderProps } from '../../types'

const BotNewHeader = ({ organizing, closeDisabled, xl, onBack, onClose }: BotNewHeaderProps) => {
  const insets = useSafeAreaInsets()
  return (
    <View style={styles.header(Platform.OS === 'ios' ? 0 : insets.top)}>
      {organizing ? (
        <GlassButton circle iconSize={BOT_NEW_HEADER_LAYOUT.glassButtonIconSize} actions={[{ icon: ACTION_ICON.back, label: BACK_LABEL, onPress: onBack }]} />
      ) : (
        <GlassButton circle iconSize={BOT_NEW_HEADER_LAYOUT.glassButtonIconSize} actions={[{ icon: ACTION_ICON.close, label: CLOSE_LABEL, onPress: onClose, disabled: closeDisabled }]} />
      )}
      <Text v="h3" accessibilityRole="header" allowFontScaling={!xl} style={[styles.title, xl && styles.titleXl]}>
        {organizing ? DELETE_ROW : SHEET_TITLE}
      </Text>
      <View style={styles.spacer(NEW_FIELD[xl ? 'xl' : 'regular'])} />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  header: (insetTop: number) => ({ flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], paddingTop: insetTop + BOT_NEW_HEADER_LAYOUT.headerPaddingTop, paddingHorizontal: theme.spacing[4], paddingBottom: theme.spacing[1] }),
  title: { flex: 1, textAlign: 'center' },
  titleXl: { fontSize: BOT_NEW_HEADER_LAYOUT.titleXlFontSize, lineHeight: BOT_NEW_HEADER_LAYOUT.titleXlLineHeight },
  spacer: (control: number) => ({ width: NEW_FIELD.regular, height: control }),
}))

export default BotNewHeader
