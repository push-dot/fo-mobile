import { KeyboardAvoidingView, Platform, View } from 'react-native'
import { initialWindowMetrics, SafeAreaInsetsContext, useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { EDIT_LOADING_ROWS, EditProfileForm, SheetPushed, useMyProfile } from '@/features/my'
import { SkeletonRows, ToastHost } from '@/shared/components'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'
import type { EditProfileScreenProps } from './types'

const EditProfileScreen = ({ section, pushed = false }: EditProfileScreenProps) => {
  const raw = useSafeAreaInsets()
  const insets = { ...raw, bottom: Platform.OS === 'ios' ? (initialWindowMetrics?.insets.bottom ?? 0) : raw.bottom }
  const keyboardUp = useKeyboardHeight() > 0
  const { data: p } = useMyProfile()
  return (
    <View style={styles.flex}>
      <KeyboardAvoidingView behavior="padding" style={styles.screen(insets.top, insets.bottom, keyboardUp)}>
        <SheetPushed value={pushed}>{p ? <EditProfileForm section={section} p={p} /> : <SkeletonRows {...EDIT_LOADING_ROWS} />}</SheetPushed>
      </KeyboardAvoidingView>
      {Platform.OS === 'ios' ? (
        <SafeAreaInsetsContext.Provider value={{ ...insets, top: 0 }}>
          <ToastHost />
        </SafeAreaInsetsContext.Provider>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  screen: (top: number, bottom: number, keyboardUp: boolean) => ({
    flex: 1,
    backgroundColor: theme.colors.bg,
    paddingTop: Platform.OS === 'android' ? top : 0,
    paddingBottom: Platform.OS === 'android' && keyboardUp ? 0 : bottom,
  }),
}))

export default EditProfileScreen
