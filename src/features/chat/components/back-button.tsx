import { router } from 'expo-router'
import { GlassButton } from '@/shared/components'
import { BACK_LABEL, CHAT_ACTION_ICONS } from '../constants'

const BACK = [{ icon: CHAT_ACTION_ICONS.back, label: BACK_LABEL, onPress: () => router.back() }] as const

const BackButton = () => <GlassButton actions={[...BACK]} />

export default BackButton
