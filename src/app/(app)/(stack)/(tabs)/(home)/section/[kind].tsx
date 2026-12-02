import { Redirect, useLocalSearchParams } from 'expo-router'
import { isSectionKind } from '@/features/jobs'
import SectionScreen from '@/screens/jobs/section-screen'
import { ROUTES } from '@/shared/navigation'
import type { KindParams } from '@/shared/navigation/types'

const Section = () => {
  const { kind } = useLocalSearchParams<KindParams>()
  return isSectionKind(kind) ? <SectionScreen kind={kind} /> : <Redirect href={ROUTES.jobs} />
}

export default Section
