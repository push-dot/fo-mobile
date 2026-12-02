import 'expo-router/entry'
import './src/theme/unistyles'
import { ignoreDevLogs } from './src/shared/infrastructure/log-ignore'
import { holdSplash } from './src/shared/infrastructure/splash'
import { installMock } from '@dev/install'

void holdSplash()
ignoreDevLogs()
installMock()
