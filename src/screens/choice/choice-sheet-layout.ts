import { ROW_MARKED, ROW_PLAIN } from './constants'

export const pm8Row = (marked: boolean) => (marked ? ROW_MARKED : ROW_PLAIN)
