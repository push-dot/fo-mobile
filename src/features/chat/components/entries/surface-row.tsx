import A2uiSurface from '../a2ui-surface'
import { useAnswerSurface, useChatWaiting } from '../../hooks'
import Appear from '../motion'
import type { SurfaceRowProps } from '../../types'

const SurfaceRow = ({ chatId, item, onLocal }: SurfaceRowProps) => {
  const waiting = useChatWaiting(chatId)
  const answerSurface = useAnswerSurface()
  return (
    <Appear>
      <A2uiSurface
        messages={item.messages}
        interactive={waiting === item.id}
        onAnswer={(surfaceId, body) => answerSurface(chatId, surfaceId, body)}
        onLocal={(_, action) => onLocal?.(item, action)}
      />
    </Appear>
  )
}

export default SurfaceRow
