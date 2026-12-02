import { router } from 'expo-router'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { PostingGrid, SECTIONS, sectionFilters } from '@/features/jobs'
import { ScreenBar, Text } from '@/shared/components'
import type { SectionScreenProps } from './types'

const SectionScreen = ({ kind }: SectionScreenProps) => {
  const s = SECTIONS[kind]
  return (
    <View style={styles.screen}>
      <ScreenBar bar={{ title: s.title, onBack: () => router.back() }}>
        {({ topInset }) => (
          <PostingGrid
            filters={sectionFilters(kind)}
            topInset={topInset}
            header={
              <Text v="b2" color="t3" style={styles.description}>
                {s.description}
              </Text>
            }
          />
        )}
      </ScreenBar>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  description: { paddingHorizontal: theme.spacing[5], paddingTop: theme.spacing[1], paddingBottom: theme.spacing[4] },
}))

export default SectionScreen
