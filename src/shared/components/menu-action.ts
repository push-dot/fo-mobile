import type { MenuAction, MenuSection } from './types'

const flatSections = (actions: MenuAction[]): MenuSection[] => {
  const at = actions.findIndex((a, i) => i > 0 && a.destructive && !actions[i - 1]!.destructive)
  return at < 0 ? [{ key: 'actions', actions }] : [{ key: 'actions', actions: actions.slice(0, at) }, { key: 'destructive', actions: actions.slice(at) }]
}

export const menuSections = (items: MenuAction[] | MenuSection[]): MenuSection[] =>
  items.length && 'actions' in items[0]! ? (items as MenuSection[]) : flatSections(items as MenuAction[])
