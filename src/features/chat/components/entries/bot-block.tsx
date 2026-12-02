import type { ReactNode } from 'react'
import { useWindowDimensions } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { XL_LINE } from '../../constants'
import { botTextMax } from '../../utils/bubble'
import BotLink from './bot-link'
import BotPlainList from './bot-plain-list'
import BotSub from './bot-sub'
import BulletList from './bullet-list'
import MdTable from './md-table'
import NumberedList from './numbered-list'
import Rich from './rich'
import type { BotBlockContext, BotTextBlock, BotBlockProps, BotBlockViews } from '../../types'

const hitsOf = (items: string[], c: BotBlockContext) => items.map((_, n) => c.above[c.at + n]!)

const VIEWS: BotBlockViews = {
  paragraph: (b, c) => <Rich v="b1" text={b.text} markId={c.markId} hitsBefore={c.above[c.at]} style={c.xl ? styles.xlLine : undefined} allowFontScaling={c.xl ? false : undefined} />,
  heading: (b, c) => <Rich v={b.level === 1 ? 'h3' : 'b2'} weight={b.level === 1 ? '700' : '600'} style={b.level === 1 ? undefined : styles.subHeading} text={b.text} markId={c.markId} hitsBefore={c.above[c.at]} />,
  sub: (b) => <BotSub text={b.text} route={b.route} />,
  table: (b, c) => <MdTable table={b} width={c.tableWidth} />,
  bullets: (b, c) => <BulletList items={b.items} markId={c.markId} hitsBefore={hitsOf(b.items, c)} />,
  link: (b) => <BotLink label={b.label} route={b.route} tail={b.tail} />,
  ordered: (b, c) => <NumberedList items={b.items} markId={c.markId} hitsBefore={hitsOf(b.items, c)} />,
  list: (b, c) => <BotPlainList items={b.items} markId={c.markId} hitsBefore={b.items.map((_, n) => c.above[c.at + n])} xl={c.xl} />,
}

const BotBlock = ({ block, ...rest }: BotBlockProps) => {
  const tableWidth = botTextMax(useWindowDimensions().width)
  return (VIEWS[block.kind] as (b: BotTextBlock, c: BotBlockContext) => ReactNode)(block, { ...rest, tableWidth })
}

const styles = StyleSheet.create((theme) => ({
  subHeading: { marginTop: theme.spacing[1] },
  xlLine: XL_LINE,
}))

export default BotBlock
