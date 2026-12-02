import { useState } from 'react'
import { Platform, View } from 'react-native'
import { initialWindowMetrics, SafeAreaProvider, useSafeAreaFrame } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { NO_INSETS } from './constants'
import SheetBody from './sheet-body'
import { floatingSheet } from './sheet-scale'
import { SheetSurface } from './sheet-surface'
import type { SheetProps } from './types'
import { useKeyboardHeight } from '@/shared/hooks/use-keyboard-height'

const IosSheet = (props: SheetProps) => {
  const frame = useSafeAreaFrame()
  const homeInset = initialWindowMetrics?.insets.bottom ?? 0
  const [height, setHeight] = useState(0)
  const keyboardUp = useKeyboardHeight() > 0
  const float = props.full ? null : floatingSheet(frame.width, Platform.Version, homeInset, keyboardUp)
  return (
    <SafeAreaProvider initialMetrics={{ frame, insets: NO_INSETS }} style={props.full ? styles.fill : styles.shrink}>
      <View
        onLayout={(e) => setHeight(e.nativeEvent.layout.height)}
        style={float ? styles.float(float.width, float.scale, height ? float.marginBottom(height) : 0) : props.full ? styles.fill : null}
      >
        <SheetSurface.Provider value={!props.full}>
          <SheetBody {...props} homeInset={homeInset} />
        </SheetSurface.Provider>
      </View>
    </SafeAreaProvider>
  )
}

const styles = StyleSheet.create(() => ({
  fill: { flex: 1 },
  shrink: { flex: 0 },
  float: (width: number, scale: number, marginBottom: number) => ({ width, alignSelf: 'center', transformOrigin: 'top', transform: [{ scale }], marginBottom }),
}))

export default IosSheet
