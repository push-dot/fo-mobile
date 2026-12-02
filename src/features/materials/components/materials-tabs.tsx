import { SegmentedControl } from '@/shared/components'
import { TABS } from '../constants'
import type { MaterialsTabsProps } from '../types'

const MaterialsTabs = ({ value, onChange }: MaterialsTabsProps) => (
  <SegmentedControl items={TABS} value={value} onChange={onChange} />
)

export default MaterialsTabs
