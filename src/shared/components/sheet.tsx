import { Platform } from 'react-native'
import IosSheet from './ios-sheet'
import SheetBody from './sheet-body'

const Sheet = Platform.OS === 'android' ? SheetBody : IosSheet

export default Sheet
