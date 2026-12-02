import { RecentList } from '@/shared/components'
import { displayName } from '@/shared/utils'
import DocRow from './doc-row'
import PickerRow from './picker-row'
import type { DocFieldProps } from '../../types'

const DocField = ({ label, doc, docId, picking, docs, onToggle, onPick, onSeeAll }: DocFieldProps) =>
  doc ? (
    <>
      <PickerRow label={label} value={displayName(doc)} onPress={onToggle} />
      {picking ? <RecentList items={docs} keyOf={(x) => x.id} onSeeAll={onSeeAll} renderItem={(x) => <DocRow fileName={x.fileName} on={x.id === docId} onPress={() => onPick(x)} />} /> : null}
    </>
  ) : null

export default DocField
