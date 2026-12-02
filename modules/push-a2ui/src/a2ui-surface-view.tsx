import { Host } from '@expo/ui'
import { requireNativeView } from 'expo'
import type { A2uiSurfaceViewProps, NativeA2uiProps } from './types'

const NativeA2uiSurfaceView = requireNativeView<NativeA2uiProps>('PushA2ui', 'A2uiSurfaceView')

const A2uiSurfaceView = ({ onAction, style, ...props }: A2uiSurfaceViewProps) => (
  <Host matchContents={{ vertical: true }} style={style}>
    <NativeA2uiSurfaceView {...props} onAction={onAction && ((e) => onAction(e.nativeEvent.message))} />
  </Host>
)

export default A2uiSurfaceView
