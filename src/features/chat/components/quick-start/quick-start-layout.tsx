import type { QsLayout, QsLayoutRender, QsLayoutSlot, QuickStartLayoutProps } from '../../types'
import LinkInput from './link-input'
import QuickStartCalendar from './quick-start-calendar'
import QuickStartCards from './quick-start-cards'
import QuickStartList from './quick-start-list'
import QuickStartMatch from './quick-start-match'

const list: QsLayoutRender = (v) =>
  v.listOpen ? <QuickStartList items={v.visible} empty={v.empty} layout={v.qs.layout} isOn={v.isOn} onPress={v.onRowPress} onSeeAll={v.onSeeAll} /> : null

const VIEWS: Record<QsLayoutSlot, Partial<Record<QsLayout, QsLayoutRender>>> = {
  top: {
    link: (v) => <LinkInput url={v.url} setUrl={v.setUrl} clip={v.clip} />,
    match: (v) => <QuickStartMatch chips={v.chips} setChips={v.setChips} option={v.option} setOption={v.setOption} />,
  },
  body: {
    calendar: (v) => <QuickStartCalendar items={v.items} task={v.task} setTask={v.setTask} />,
    cards: (v) => (
      <QuickStartCards qs={v.qs} items={v.visible} all={v.all} isOn={v.isCardOn} onPick={v.onCardPick} custom={v.custom} setCustom={v.setCustom} onSeeAll={v.onSeeAll} />
    ),
    pick: list,
    status: list,
    reply: list,
  },
}

const QuickStartLayout = ({ slot, view }: QuickStartLayoutProps) => VIEWS[slot][view.qs.layout]?.(view) ?? null

export default QuickStartLayout
