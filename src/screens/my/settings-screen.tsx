import { router } from 'expo-router'
import { ActivityIndicator, Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import {
  AGENT_NOTE,
  AGENT_TITLE,
  BusinessInfo,
  blockedRowLabel,
  careerRowLabel,
  contactRowLabel,
  LANGS,
  LOAD_FAILED,
  MY_ROUTES,
  NOTIFICATION_ROWS,
  NOTIFY_SUB,
  READ_FILES_ROW,
  REFERENCE_LABEL,
  REFERENCE_SUB,
  RESTORE_PURCHASES_LABEL,
  RETRY_LABEL,
  SETTINGS_GROUPS,
  SETTINGS_ROWS,
  SETTINGS_TITLE,
  SettingsProfileRow,
  SettingsShell,
  SettingsToggle,
  SUPPORT_MAIL,
  THEME_CHOICES,
  themeRowLabel,
  TONES,
  toneRowLabel,
  useAccountActions,
  useBlocked,
  useSettings,
  type SettingsPickKind,
} from '@/features/my'
import { SettingsGroup, SettingsRow, StatusNote, Switch } from '@/shared/components'
import { useDeleteAccount, useSignOut } from '@/features/auth'
import { openUrl } from '@/shared/infrastructure'
import { useThemePreference } from '@/theme'
import { LOCALE } from '@/shared/i18n'
import { usePersonalPurchase } from '@/features/billing'
import { consentTurnedOff, useGrantConsent } from '@/features/chat'
import { MARKETING_COPY, useMarketingConsent, useReferenceToggle } from '@/features/consent'
import { SETTINGS_SCREEN_LAYOUT } from './constants'

const pick = (kind: SettingsPickKind) => () => router.push({ pathname: MY_ROUTES.settingsPick, params: { kind } })

const SettingsScreen = () => {
  const { s, set, isError, refetch } = useSettings()
  const theme = useThemePreference((state) => state.choice)
  const grantConsent = useGrantConsent()
  const reference = useReferenceToggle({ granted: grantConsent, turnedOff: consentTurnedOff })
  const iosPicker = Platform.OS === 'ios'
  const marketing = useMarketingConsent()
  const blocked = useBlocked()
  const purchase = usePersonalPurchase()
  const signOut = useSignOut()
  const deleteAccount = useDeleteAccount()
  const account = useAccountActions({ signOut, deleteAccount })
  if (!s) {
    return (
      <SettingsShell title={SETTINGS_TITLE}>
        {isError ? (
          <StatusNote lines={[LOAD_FAILED]} action={{ label: RETRY_LABEL, onPress: () => void refetch() }} style={styles.loadState} />
        ) : (
          <ActivityIndicator style={styles.loadState} />
        )}
      </SettingsShell>
    )
  }
  return (
    <SettingsShell title={SETTINGS_TITLE}>
      <SettingsGroup>
        <SettingsProfileRow />
      </SettingsGroup>

      <SettingsGroup title={SETTINGS_GROUPS.general} note={SETTINGS_GROUPS.generalNote}>
        <SettingsRow label={LANGS.find((l) => l.key === LOCALE)?.label ?? ''} picker onPress={pick('locale')} />
        <SettingsRow label={themeRowLabel(THEME_CHOICES.find((t) => t.key === theme)?.label ?? '')} picker onPress={pick('theme')} />
      </SettingsGroup>

      <SettingsGroup title={SETTINGS_GROUPS.notifications}>
        {NOTIFICATION_ROWS.map((row) => (
          <SettingsRow key={row.key} label={row.label} sub={NOTIFY_SUB[row.key]} right={<SettingsToggle field={row.key} label={row.label} settings={s} set={set} />} />
        ))}
        <SettingsRow
          label={MARKETING_COPY.label}
          sub={MARKETING_COPY.sub}
          right={<Switch label={MARKETING_COPY.label} value={marketing.on} onValueChange={(v) => marketing.save(v)} />}
        />
      </SettingsGroup>

      <SettingsGroup title={SETTINGS_GROUPS.hub}>
        <SettingsRow label={SETTINGS_ROWS.profilePublic} right={<SettingsToggle field="profilePublic" label={SETTINGS_ROWS.profilePublic} settings={s} set={set} />} />
        <SettingsRow label={careerRowLabel(s.careerStatusVisibility)} onPress={() => router.push(MY_ROUTES.settingsCareer)} mutedChevron />
        <SettingsRow label={contactRowLabel(s.contactVisibility)} onPress={pick('contact')} picker={iosPicker} mutedChevron />
        <SettingsRow label={blockedRowLabel(blocked.data?.page.total)} mutedChevron onPress={() => router.push(MY_ROUTES.settingsBlocked)} />
      </SettingsGroup>

      <SettingsGroup title={AGENT_TITLE} note={AGENT_NOTE}>
        <SettingsRow
          label={toneRowLabel(TONES.find((t) => t.key === s.defaultTone)?.label ?? '')}
          onPress={pick('tone')}
          picker={iosPicker}
          mutedChevron
        />
        <SettingsRow label={READ_FILES_ROW.label} right={<SettingsToggle field={READ_FILES_ROW.key} label={READ_FILES_ROW.label} settings={s} set={set} />} />
        <SettingsRow
          label={REFERENCE_LABEL}
          sub={REFERENCE_SUB}
          right={<Switch label={REFERENCE_LABEL} value={reference.value} onValueChange={reference.toggle} />}
        />
      </SettingsGroup>

      <SettingsGroup title={SETTINGS_GROUPS.etc}>
        <SettingsRow label={SETTINGS_ROWS.support} onPress={() => void openUrl(SUPPORT_MAIL)} />
        <SettingsRow label={SETTINGS_ROWS.legal} onPress={() => router.push(MY_ROUTES.settingsLegal)} />
        <SettingsRow label={RESTORE_PURCHASES_LABEL} onPress={purchase.restore} right={<View />} />
        <SettingsRow label={SETTINGS_ROWS.logout} danger onPress={account.logout} right={<View />} />
        <SettingsRow label={SETTINGS_ROWS.withdraw} danger onPress={account.withdraw} right={<View />} />
      </SettingsGroup>

      <BusinessInfo />
    </SettingsShell>
  )
}

const styles = StyleSheet.create({ loadState: { marginTop: SETTINGS_SCREEN_LAYOUT.loadStateMarginTop } })

export default SettingsScreen
