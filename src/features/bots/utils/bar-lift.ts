import { BAR_EDGE, TAB_CLEARANCE } from '../constants'

export const barLift = (keyboard: number, ios: boolean) =>
  keyboard > 0 ? (ios ? keyboard + BAR_EDGE : Math.max(0, keyboard - TAB_CLEARANCE)) : ios ? TAB_CLEARANCE + BAR_EDGE : BAR_EDGE
