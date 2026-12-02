import { HOME_CHROME } from '../constants'
import type { HomeChrome } from '../types'

export const homeChrome = (xl: boolean): HomeChrome => HOME_CHROME[xl ? 'xl' : 'regular']
