import { paymentsOpen } from '@/features/billing'
import { useChatAccount } from '../../api/hooks'
import { planRequired } from '../../utils/usage'
import ErrorLine from './error-line'
import type { PlanRequiredProps } from '../../types'

const PlanRequired = ({ id }: PlanRequiredProps) => {
  const account = useChatAccount(true).data
  return <ErrorLine id={id} text={planRequired(account?.plan, paymentsOpen(account))} />
}

export default PlanRequired
