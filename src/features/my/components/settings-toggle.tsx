import { Switch } from '@/shared/components'
import type { SettingsToggleProps } from '../types'

const SettingsToggle = ({ field, label, settings, set }: SettingsToggleProps) => (
  <Switch label={label} value={!!settings[field]} onValueChange={(v) => set({ [field]: v })} />
)

export default SettingsToggle
