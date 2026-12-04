import { SETTINGS_PICK_KEY } from '../constants'
import type { PickSource, SettingsPickField, SettingsPickKind, SettingsPickSources } from '../types'

const settingsField =
  (field: SettingsPickField) =>
  ({ settings }: SettingsPickSources): PickSource => ({ read: () => settings.read(field), write: (key) => settings.write(field, key) })

const PICK_SOURCES: Record<SettingsPickKind, (sources: SettingsPickSources) => PickSource> = {
  theme: ({ theme }) => theme,
  locale: ({ locale }) => locale,
  career: settingsField(SETTINGS_PICK_KEY.career),
  contact: settingsField(SETTINGS_PICK_KEY.contact),
  tone: settingsField(SETTINGS_PICK_KEY.tone),
}

export const settingsPickSource = (kind: SettingsPickKind, sources: SettingsPickSources) => PICK_SOURCES[kind](sources)

export const applyPick = (source: PickSource, key: string) => {
  if (key !== source.read()) source.write(key)
}
