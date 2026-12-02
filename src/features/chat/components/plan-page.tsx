import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text } from '@/shared/components'
import { PLAN_COPY, PLAN_HEADER, PLANS, PLAN_PAGE_LAYOUT } from '../constants'
import { usePaidAction } from '../hooks'
import { isTopPlan, planBadge, planCardDisabled } from '../utils/plan'
import BackButton from './back-button'
import Appear from './motion'
import PageModal from './page-modal'
import LinkRow from './plan/link-row'
import PlanCard from './plan/plan-card'
import type { PlanPageProps } from '../types'

const PlanPage = ({ inSheet = false }: PlanPageProps) => {
  const { account, purchase, pay } = usePaidAction()
  return (
    <PageModal
      title={PLAN_COPY.title}
      tight
      page={!inSheet}
      nav={!inSheet}
      left={<BackButton />}
      footer={
        isTopPlan(account?.plan) ? (
          <Button label={PLAN_COPY.ultraActive} disabled />
        ) : (
          <Button label={PLAN_COPY.upgrade} onPress={pay(() => purchase.buyPlan('ULTRA', account?.plan))} disabled={purchase.pending || !account} />
        )
      }
    >
      {account ? (
        <Appear kind="fade">
          <Text v="h2" style={styles.header}>
            {PLAN_HEADER}
          </Text>
          <View style={styles.plans}>
            {PLANS.map((p) => (
              <PlanCard
                key={p.key}
                plan={p}
                badge={planBadge(p.key, account.plan)}
                current={p.key === account.plan}
                disabled={planCardDisabled(purchase.pending, p.key, account.plan)}
                onPress={pay(() => purchase.buyPlan(p.key as 'PRO' | 'ULTRA', account.plan))}
              />
            ))}
          </View>
          <LinkRow label={PLAN_COPY.buyCredits} onPress={pay(() => purchase.buyCredits())} />
        </Appear>
      ) : null}
    </PageModal>
  )
}

const styles = StyleSheet.create((theme) => ({
  header: { paddingTop: PLAN_PAGE_LAYOUT.headerPaddingTop, paddingHorizontal: theme.spacing[6], paddingBottom: theme.spacing[4] },
  plans: { paddingHorizontal: theme.spacing[5], gap: theme.spacing[2] },
}))

export default PlanPage
