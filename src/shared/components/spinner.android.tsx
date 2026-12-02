import { CircularProgressIndicator } from '@expo/ui/jetpack-compose'
import { size as sizeModifier } from '@expo/ui/jetpack-compose/modifiers'
import { useColors } from '@/theme'
import { SPINNER, SPINNER_TRACK_ALPHA } from './constants'
import NativeHost from './native-host'
import type { SpinnerProps } from './types'

const Spinner = ({ size = SPINNER.size, color = 'acText' }: SpinnerProps) => {
  const stroke = useColors()[color]
  return (
    <NativeHost matchContents>
      <CircularProgressIndicator
        color={stroke}
        trackColor={`${stroke}${SPINNER_TRACK_ALPHA}`}
        strokeWidth={(size * SPINNER.stroke) / SPINNER.box}
        modifiers={[sizeModifier(size, size)]}
      />
    </NativeHost>
  )
}

export default Spinner
