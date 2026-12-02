import type { WheelPickerProps } from './types'
import WheelRadioList from './wheel-radio-list'
import WheelSnap from './wheel-snap'

const WheelPicker = (props: WheelPickerProps) => (props.columns ? <WheelSnap {...props} /> : <WheelRadioList {...props} />)

export default WheelPicker
