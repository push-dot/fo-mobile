import { GRID } from '../constants'

export const gridFillWidth = (screenWidth: number) => Math.floor((screenWidth - GRID.padding * 2 - GRID.gap) / 2)

export const gridItemSize = (cardWidth: number) => cardWidth * GRID.mediaRatio + GRID.metaHeight
