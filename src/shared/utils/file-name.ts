import { FILE_EXTENSION } from './constants'

export const displayName = (name: string) => name.replace(FILE_EXTENSION, '')

export const extensionOf = (name: string) => name.slice(displayName(name).length)
