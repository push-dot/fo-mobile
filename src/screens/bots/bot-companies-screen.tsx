import { router } from 'expo-router'
import { Platform, ScrollView, View } from 'react-native'
import { SettingsGroup, SettingsRow, Text, TopBar } from '@/shared/components'
import { companiesTitle, companyNames, useBots } from '@/features/bots'
import { StyleSheet } from 'react-native-unistyles'
import { BOT_COMPANIES_SCREEN_LAYOUT } from './constants'

const BotCompaniesScreen = () => {
  const names = companyNames(useBots().data)
  return (
    <View style={styles.screen}>
      <TopBar back={{ circle: true }} variant={Platform.OS === 'ios' ? 'tall' : 'default'} onBack={() => router.back()} />
      <ScrollView contentContainerStyle={styles.content}>
        <Text v="h2" weight="700" accessibilityRole="header" style={styles.title}>
          {companiesTitle(names.length)}
        </Text>
        <SettingsGroup>
          {names.map((name) => (
            <SettingsRow key={name} label={name} />
          ))}
        </SettingsGroup>
      </ScrollView>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  content: { paddingHorizontal: theme.spacing[5], paddingBottom: theme.spacing[6] },
  title: { fontSize: BOT_COMPANIES_SCREEN_LAYOUT.titleFontSize, lineHeight: BOT_COMPANIES_SCREEN_LAYOUT.titleLineHeight, paddingTop: theme.spacing[2], paddingBottom: theme.spacing[3] },
}))

export default BotCompaniesScreen
