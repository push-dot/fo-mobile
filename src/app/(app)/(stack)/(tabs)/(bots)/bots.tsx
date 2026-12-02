import { lazyTab } from '@/shared/navigation'

const BotsTab = lazyTab(() => import('@/screens/bots/bot-home-screen'))

export default BotsTab
