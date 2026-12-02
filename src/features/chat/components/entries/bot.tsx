import { useContext } from 'react'
import { useXlBoardText } from '@/shared/hooks/use-xl-chrome'
import type { BotTextProps } from '../../types'
import { markedLines, splitBotText } from '../../utils/bot-text'
import { hitsBefore } from '../../utils/find'
import { plainOf } from '../../utils/rich-text'
import BotBlock from './bot-block'
import BotSources from './bot-sources'
import Bubble from './bubble'
import BulletList from './bullet-list'
import Detail from './detail'
import ProfileUndo from './profile-undo'
import { FindHighlight } from '../../hooks'

const BotText = ({ item }: BotTextProps) => {
  const xl = useXlBoardText()
  const { query } = useContext(FindHighlight)
  const blocks = splitBotText(item.text)
  const above = hitsBefore(blocks.flatMap(markedLines).map(plainOf), query)
  const first = blocks.map((_, i) => blocks.slice(0, i).reduce((sum, b) => sum + markedLines(b).length, 0))
  return (
    <Bubble>
      {blocks.map((block, i) => (
        <BotBlock key={i} block={block} markId={item.id} at={first[i]!} above={above} xl={xl} />
      ))}
      {item.undo ? <ProfileUndo changeId={item.undo} /> : null}
      {item.detail ? <Detail text={item.detail} /> : null}
      {item.bullets?.length ? <BulletList items={item.bullets} markId={item.id} /> : null}
      {item.sources?.length ? <BotSources itemId={item.id} sources={item.sources} xl={xl} /> : null}
    </Bubble>
  )
}

export default BotText
