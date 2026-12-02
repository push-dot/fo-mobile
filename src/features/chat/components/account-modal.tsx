import { router } from 'expo-router'
import { useChatAccount } from '../api/hooks'
import { accountPagePath } from '@/shared/navigation/routes'
import { ACCOUNT_COPY } from '../constants'
import AccountPage from './account/account-page'
import PageModal from './page-modal'

const AccountModal = () => {
  const account = useChatAccount(true)
  return (
    <PageModal title={ACCOUNT_COPY.title} tight>
      <AccountPage
        account={account.data}
        onPlan={() => router.push(accountPagePath('plan'))}
        onUsage={() => router.push(accountPagePath('usage'))}
        onMemories={() => router.push(accountPagePath('memories'))}
      />
    </PageModal>
  )
}

export default AccountModal
