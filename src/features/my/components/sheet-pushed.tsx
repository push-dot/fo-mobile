import { createContext, useContext } from 'react'
import type { SheetPushedProps } from '../types'

const SheetPushedContext = createContext(false)

export const useSheetPushed = () => useContext(SheetPushedContext)

const SheetPushed = ({ value, children }: SheetPushedProps) => <SheetPushedContext value={value}>{children}</SheetPushedContext>

export default SheetPushed
