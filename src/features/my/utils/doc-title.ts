import { DOC_TITLE_MAX } from '../constants'

export const titleLength = (title: string) => Array.from(title).length

export const clipTitle = (title: string, max = DOC_TITLE_MAX) => Array.from(title).slice(0, max).join('')

export const typedTitle = (prev: string, typed: string, max = DOC_TITLE_MAX) => {
  const len = titleLength(typed)
  if (len <= max || len <= titleLength(prev)) return typed
  return titleLength(prev) > max ? prev : clipTitle(typed, max)
}

export const savedLength = (title: string) => titleLength(title.trim())

export const titleOver = (title: string, max = DOC_TITLE_MAX) => savedLength(title) > max

export const renamedTitle = (current: string, typed: string) => {
  const next = typed.trim()
  return next && next !== current ? next : null
}
