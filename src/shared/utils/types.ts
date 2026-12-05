export type LayerShadow = {
  shadowColor: string
  shadowOpacity: number
  shadowRadius: number
  shadowOffset: { width: number; height: number }
}

export type TextWeight = 'regular' | 'semibold'

export type Paged = { hasNextPage: boolean; isFetchingNextPage: boolean; fetchNextPage: () => unknown }

export type DateFormat = {
  monthDay: (month: number, day: number) => string
  yearMonth: (year: number, month: number) => string
  fullDate: (year: number, month: number, day: number) => string
  numericDate: (year: number, month: number, day: number) => string
  clock: (pm: boolean, hour: number, minute: string) => string
  hour: (pm: boolean, hour: number) => string
}
