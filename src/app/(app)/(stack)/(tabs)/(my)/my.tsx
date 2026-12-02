import { lazyTab } from '@/shared/navigation'

const MyTab = lazyTab(() => import('@/screens/my/my-screen'))

export default MyTab
