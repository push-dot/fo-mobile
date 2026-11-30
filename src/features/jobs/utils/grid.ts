const GRID_PADDING = 20
const GRID_GAP = 12

export const gridFillWidth = (screenWidth: number) => Math.floor((screenWidth - GRID_PADDING * 2 - GRID_GAP) / 2)
