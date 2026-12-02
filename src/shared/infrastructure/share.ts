import { Share } from 'react-native'

export const shareMessage = (content: Parameters<typeof Share.share>[0]) => Share.share(content).catch(() => undefined)
