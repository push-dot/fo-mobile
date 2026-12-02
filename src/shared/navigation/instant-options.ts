import type { InstantOptionsArgs, InstantParams } from './types'

const isInstant = (params: unknown): boolean => {
  const p = params as InstantParams | undefined
  return !!p && (!!p.instant || isInstant(p.params))
}

export const instantNone = ({ route }: InstantOptionsArgs) => ({
  animation: isInstant(route.params) ? ('none' as const) : ('default' as const),
})
