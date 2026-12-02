import { useLocalSearchParams } from 'expo-router'
import { PROPOSAL_SEND, ProposalSheet, proposalSubtitle, useProposal } from '@/features/hub'
import { Sheet } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { firstParam } from '@/shared/utils'
import type { UserIdParams } from '@/shared/navigation/types'

const ProposalSheetScreen = () => {
  const userId = firstParam(useLocalSearchParams<UserIdParams>().userId)
  const proposal = useProposal(userId)
  const bound = useSheetScrollMax()
  const p = proposal.profile

  if (!userId) return null

  return (
    <Sheet onLayout={bound.onSheetLayout} action={{ label: PROPOSAL_SEND, onPress: proposal.send, disabled: proposal.disabled }}>
      <ProposalSheet
        name={p?.displayName ?? ''}
        subtitle={p ? proposalSubtitle(p) : ''}
        message={proposal.message}
        maxHeight={bound.maxHeight}
        onScrollLayout={bound.onScrollLayout}
        error={proposal.error}
        onMessage={proposal.setMessage}
        onError={proposal.setError}
      />
    </Sheet>
  )
}

export default ProposalSheetScreen
