import { useLocalSearchParams } from 'expo-router'
import type { ProfileSection } from '@/features/my'
import EditProfileScreen from '@/screens/my/edit-profile-screen'
import type { SectionParams } from '@/shared/navigation/types'

const AccountEditProfile = () => {
  const { section } = useLocalSearchParams<SectionParams<ProfileSection>>()
  return <EditProfileScreen section={section} pushed />
}

export default AccountEditProfile
