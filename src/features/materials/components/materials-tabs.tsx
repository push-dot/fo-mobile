import { SegmentedControl } from '@/shared/components'
import { TABS } from '../constants'
import type { MaterialTab } from '../types'

const MaterialsTabs = ({ value, onChange }: { value: MaterialTab; onChange: (tab: MaterialTab) => void }) => (
  <SegmentedControl items={TABS} value={value} onChange={onChange} />
)

export default MaterialsTabs
