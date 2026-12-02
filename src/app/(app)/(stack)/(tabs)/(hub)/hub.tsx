import { lazyTab } from '@/shared/navigation'

const HubTab = lazyTab(() => import('@/screens/hub/hub-screen'))

export default HubTab
