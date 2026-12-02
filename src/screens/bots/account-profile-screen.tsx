import { router } from 'expo-router'
import { DEFAULT_DOC, OwnProfileTab, PageModal } from '@/features/chat'
import { useSessionUserId } from '@/features/auth'
import { profileShareMessage, useProfile } from '@/features/hub'
import { GlassButton } from '@/shared/components'
import { shareMessage, WEB_BASE_URL } from '@/shared/infrastructure'
import { BACK_LABEL, SHARE_LABEL, ACTION_ICON } from './constants'

const AccountProfileScreen = () => {
  const id = useSessionUserId() ?? ''
  const { data: p } = useProfile(id)
  return (
    <PageModal
      title={DEFAULT_DOC}
      tight
      left={<GlassButton actions={[{ icon: ACTION_ICON.back, label: BACK_LABEL, onPress: () => router.back() }]} />}
      right={<GlassButton actions={[{ icon: ACTION_ICON.share, label: SHARE_LABEL, onPress: () => void shareMessage({ message: profileShareMessage(WEB_BASE_URL, id, p) }) }]} />}
    >
      <OwnProfileTab />
    </PageModal>
  )
}

export default AccountProfileScreen
