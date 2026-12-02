import { XlGate } from './xl-gate'
import type { XlBoardChromeProps } from './types'

const XlBoardChrome = ({ children }: XlBoardChromeProps) => <XlGate.Provider value="board">{children}</XlGate.Provider>

export default XlBoardChrome
