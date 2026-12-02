import { router } from 'expo-router'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { useAuthMe, useMyProfile } from '../api/hooks'
import { LOGIN_LABEL, MY_ROUTES, SETTINGS_PROFILE_ROW_LAYOUT } from '../constants'
import Avatar from './avatar'

const SettingsProfileRow = () => {
  const { data: me } = useMyProfile()
  const { data: account } = useAuthMe()
  const login = LOGIN_LABEL[account?.provider ?? ''] ?? ''
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${me?.displayName ?? ''}, ${login}`}
      onPress={() => router.push(MY_ROUTES.editProfileBasic)}
      style={styles.profile}
    >
      <Avatar name={me?.displayName ?? ''} url={me?.avatarUrl} />
      <View style={styles.profileText}>
        <Text v="b1" weight="700">
          {me?.displayName}
        </Text>
        <Text v="c1" color="t3">
          {login}
        </Text>
      </View>
      <Icon name="chev" size={SETTINGS_PROFILE_ROW_LAYOUT.chevIconSize} color="t1" />
    </Pressable>
  )
}

const styles = StyleSheet.create((theme) => ({
  profile: { minHeight: SETTINGS_PROFILE_ROW_LAYOUT.profileMinHeight, flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3] },
  profileText: { flex: 1 },
}))

export default SettingsProfileRow
