import { Stack } from 'expo-router'
import { Platform } from 'react-native'
import { useColors } from '@/theme'
import GlassButton from './glass-button'
import { headerActionItems, nativeHeaderOptions } from './native-header-items'
import TopBar from './top-bar'
import type { NativeTopBarProps } from './types'

const ios = Platform.OS === 'ios'

const NativeTopBar = ({ title, onBack, left, right, actions, items: barItems, separate = false, titleView, transparent = false }: NativeTopBarProps) => {
  const c = useColors()
  const glass = actions?.length ? <GlassButton actions={actions} /> : undefined
  if (!ios) return <TopBar title={title} onBack={onBack} right={right ?? glass} left={left ?? titleView} backdrop={transparent ? 'transparent' : undefined} />
  const items = barItems ?? (actions?.length ? headerActionItems(actions, c, separate) : undefined)
  const custom = right ?? glass
  return (
    <Stack.Screen
      options={{
        ...nativeHeaderOptions(c),
        title: title ?? '',
        headerTitle: titleView ? () => titleView : undefined,
        unstable_headerLeftItems: left ? () => [{ type: 'custom', element: left, hidesSharedBackground: true }] : undefined,
        unstable_headerRightItems: items
          ? () => items
          : custom
            ? () => [{ type: 'custom', element: <>{custom}</>, hidesSharedBackground: true }]
            : undefined,
      }}
    />
  )
}

export default NativeTopBar
