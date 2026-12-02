import { LogBox } from 'react-native'
import { IGNORED_LOGS } from './constants'

export const ignoreDevLogs = () => LogBox.ignoreLogs([...IGNORED_LOGS])
