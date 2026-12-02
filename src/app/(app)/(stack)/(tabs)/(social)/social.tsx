import { lazyTab } from '@/shared/navigation'

const SocialTab = lazyTab(() => import('@/screens/social/social-screen'))

export default SocialTab
