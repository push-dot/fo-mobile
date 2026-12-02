import { XL_BOARD_TEXT_SCALE, XL_CHROME, XL_TEXT_SCALE } from './constants'

export const isXlBoardText = (fontScale: number) => Math.round(fontScale * 100) >= Math.round(XL_BOARD_TEXT_SCALE * 100)

export const isXlScale = (fontScale: number) => fontScale >= XL_TEXT_SCALE

export const xlChrome = (xl: boolean) => ({ ...XL_CHROME[xl ? 'xl' : 'regular'] })
