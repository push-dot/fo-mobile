import type { ChatItem } from '../types'

export const sameSkeleton = (a: readonly ChatItem[], b: readonly ChatItem[]) => {
  if (a === b) return true
  if (a.length !== b.length) return false
  const last = a.length - 1
  for (let i = 0; i < last; i++) if (a[i] !== b[i]) return false
  const x = a[last]
  const y = b[last]
  if (!x || !y || x === y) return true
  if (x.type !== 'agentText' || y.type !== 'agentText' || x.id !== y.id) return false
  const keys = new Set([...Object.keys(x), ...Object.keys(y)])
  keys.delete('text')
  return [...keys].every((k) => (x as Record<string, unknown>)[k] === (y as Record<string, unknown>)[k])
}
