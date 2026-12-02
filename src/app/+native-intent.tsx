import { AUTH_CALLBACK_PATH } from '@/shared/navigation/constants'
import type { SystemPathArgs } from '@/shared/navigation/types'

export const redirectSystemPath = ({ path }: SystemPathArgs) =>
  path.includes(AUTH_CALLBACK_PATH) ? '/' : path
