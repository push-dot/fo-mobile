import { LinearGradient } from 'expo-linear-gradient'
import { Platform, Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Avatar } from '@/features/my'
import { Glass, Icon, NativeTopBar, nativeBarItems } from '@/shared/components'
import { useColors } from '../../../../theme'
import { NEW_BOT_LABEL } from './copy'
import type { HomeChrome } from './metrics'

const BotHomeHeader = ({
  chrome,
  topInset,
  label,
  name,
  avatarUrl,
  onAccount,
  onNew,
  scrolled,
  hideNew = false,
}: {
  chrome: HomeChrome
  topInset: number
  label: string
  name: string
  avatarUrl: string | null
  onAccount: () => void
  onNew: () => void
  scrolled: boolean
  hideNew?: boolean
}) => {
  const c = useColors()
  const avatar = (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onAccount}>
      <Avatar name={name} url={avatarUrl} size={chrome.avatar} />
    </Pressable>
  )
  if (nativeBarItems)
    return (
      <>
        <NativeTopBar transparent separate left={avatar} actions={hideNew ? undefined : [{ icon: 'plus', label: NEW_BOT_LABEL, onPress: onNew }]} />
        {scrolled ? (
          <View pointerEvents="none" style={styles.nativeFade(topInset, chrome.header)}>
            <LinearGradient colors={[`${c.bg}CC`, `${c.bg}00`]} style={styles.fade} />
          </View>
        ) : null}
      </>
    )
  return (
    <View style={styles.bar(topInset, chrome.header)}>
      {scrolled ? (
        <LinearGradient pointerEvents="none" colors={[`${c.bg}CC`, `${c.bg}00`]} style={styles.fade} />
      ) : null}
      {avatar}
      {hideNew ? null : (
        <Glass interactive style={styles.face(chrome.control)}>
          <Pressable accessibilityRole="button" accessibilityLabel={NEW_BOT_LABEL} onPress={onNew} style={styles.face(chrome.control)}>
            <Icon name="plus" size={22} />
          </Pressable>
        </Glass>
      )}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  bar: (topInset: number, header: number) => ({
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 4,
    height: topInset + header,
    paddingTop: topInset,
    paddingHorizontal: theme.spacing[4],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  }),
  fade: { position: 'absolute', top: 0, left: 0, right: 0, bottom: -theme.spacing[3] },
  nativeFade: (topInset: number, header: number) => ({ position: 'absolute', top: 0, left: 0, right: 0, zIndex: 4, height: topInset + header }),
  face: (size: number) => ({
    width: size,
    height: size,
    borderRadius: size / 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Platform.OS === 'android' ? theme.colors.fill : 'transparent',
  }),
}))

export default BotHomeHeader
