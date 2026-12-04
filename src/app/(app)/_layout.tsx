import { Slot } from 'expo-router'
import { useColdStartTermsCheck } from '@/features/auth'
import { useRecoverPurchases } from '@/features/billing'
import { useHomeSnapshotSync, useTabPrefetch } from '@/features/home'
import { useLocaleSync } from '@/features/my'
import { PushDevice } from '@/features/notifications'
import { WarmWebView } from '@/features/web-detail'
import { devOverrides } from '@/shared/infrastructure'

const AppLayout = () => {
  const ready = useHomeSnapshotSync()
  useColdStartTermsCheck()
  useTabPrefetch(ready)
  useRecoverPurchases()
  useLocaleSync()
  if (!ready) return null
  return (
    <>
      <Slot />
      <PushDevice />
      {devOverrides().warmWebView() ? <WarmWebView /> : null}
    </>
  )
}

export default AppLayout
