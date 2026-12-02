import { router } from 'expo-router'
import { useState } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { MY_ACTIVITY_TITLE } from '@/features/home'
import { ActivityTab, type ActivitySub } from '@/features/my'
import { ScreenBar } from '@/shared/components'

const MyActivityScreen = () => {
  const [sub, setSub] = useState<ActivitySub>('applications')
  return (
    <View style={styles.screen}>
      <ScreenBar bar={{ title: MY_ACTIVITY_TITLE, onBack: () => router.back() }}>
        {() => <ActivityTab sub={sub} onSub={setSub} />}
      </ScreenBar>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
}))

export default MyActivityScreen
