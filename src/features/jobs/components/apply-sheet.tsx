import { View } from 'react-native'
import type { ApplySheetProps } from '../types'
import { extraNote } from '../utils'
import DocRow from './doc-row'

const ApplySheet = ({ main, extras, pickedId, extraIds, onPick, onToggleExtra }: ApplySheetProps) => (
  <View>
    {main.map((d) => (
      <DocRow key={d.id} doc={d} on={d.id === pickedId} onPress={() => onPick(d.id)} />
    ))}
    {extras.map((d) => (
      <DocRow key={d.id} doc={{ ...d, note: extraNote(d) }} multi on={extraIds.includes(d.id)} onPress={() => onToggleExtra(d.id)} />
    ))}
  </View>
)

export default ApplySheet
