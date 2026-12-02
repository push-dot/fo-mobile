import { router } from 'expo-router'
import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { BOOKMARKS_TITLE } from '@/features/home'
import { ActivityBookmarks } from '@/features/my'
import { ScreenBar } from '@/shared/components'

const BookmarksScreen = () => {
  return (
    <View style={styles.screen}>
      <ScreenBar bar={{ title: BOOKMARKS_TITLE, onBack: () => router.back() }}>
        {() => (
          <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={styles.content}>
            <ActivityBookmarks />
          </ScrollView>
        )}
      </ScreenBar>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: { flexGrow: 1 },
}))

export default BookmarksScreen
