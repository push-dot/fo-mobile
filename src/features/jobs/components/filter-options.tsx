import { Chip, FilterGroup } from '@/shared/components'
import type { FilterOptionsProps } from '../types'

const FilterOptions = <K extends string>({ options, selected, onToggle }: FilterOptionsProps<K>) => (
  <FilterGroup>
    {options.map((o) => (
      <Chip sheet key={o.key} label={o.label} check on={selected.includes(o.key)} onPress={() => onToggle(o.key)} />
    ))}
  </FilterGroup>
)

export default FilterOptions
