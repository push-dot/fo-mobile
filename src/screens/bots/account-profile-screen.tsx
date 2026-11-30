import { router } from 'expo-router'
import { DEFAULT_DOC, PageModal, useShareFile } from '@/features/chat'
import { profileShareMessage, useProfile, useViewerId } from '@/features/hub'
import { ProfileTab, useMyProfile } from '@/features/my'
import { GlassButton } from '@/shared/components'
import { shareMessage } from '@/shared/infrastructure'

const AccountProfileScreen = () => {
  const id = useViewerId() ?? ''
  const { data: p } = useProfile(id)
  const { data: me } = useMyProfile()
  const share = useShareFile()
  return (
    <PageModal
      title={DEFAULT_DOC}
      tight
      left={<GlassButton actions={[{ icon: 'back', label: '뒤로', onPress: () => router.back() }]} />}
      right={<GlassButton actions={[{ icon: 'share', label: '공유', onPress: () => void shareMessage({ message: profileShareMessage(id, p) }) }]} />}
    >
      <ProfileTab
        share={false}
        exporting={share.isPending}
        onExport={me ? () => share.mutate({ profile: true, name: me.displayName, photo: !!me.avatarUrl }) : undefined}
      />
    </PageModal>
  )
}

export default AccountProfileScreen
