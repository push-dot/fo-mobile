import { Platform } from 'react-native'
import { A2uiSurfaceView } from '@modules/push-a2ui'
import { useColors } from '@/theme'
import { A2UI_STRICT_THEME } from '../constants'
import { routeA2uiAction } from '../utils/a2ui-action'
import { a2uiThemeJson } from '../utils/a2ui-theme'
import type { A2uiSurfaceProps } from '../types'

const A2uiSurface = ({ messages, interactive, onAnswer, onLocal }: A2uiSurfaceProps) => {
  const theme = a2uiThemeJson(useColors(), Platform.OS === 'ios' ? 'ios' : 'android', A2UI_STRICT_THEME)
  const json = messages.map((m) => JSON.stringify(m))
  const onAction = (message: string) => {
    const routed = routeA2uiAction(message, interactive)
    if (routed?.kind === 'answer') onAnswer(routed.surfaceId, routed.body)
    else if (routed?.kind === 'local') onLocal(routed.surfaceId, routed.action)
  }
  return <A2uiSurfaceView messages={json} theme={theme} interactive={interactive} onAction={onAction} />
}

export default A2uiSurface
