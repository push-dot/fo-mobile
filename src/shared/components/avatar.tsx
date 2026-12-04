import { Image } from 'expo-image'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { fontFor } from '@/theme'
import { useImageFailed } from '@/shared/hooks/use-image-failed'
import { assetUrl } from '@/shared/infrastructure'
import { AVATAR_SCALE } from './constants'
import Text from './text'
import type { AvatarProps } from './types'

const Avatar = ({ initial, url, size, square = false }: AvatarProps) => {
  const [failed, fail] = useImageFailed(url)
  if (url && !failed) return <Image source={assetUrl(url)} style={styles.box(size, square)} recyclingKey={url} cachePolicy="memory-disk" onError={fail} accessibilityIgnoresInvertColors />
  return (
    <View style={[styles.box(size, square), styles.fallback]}>
      <Text style={styles.initial(size, square)}>{initial}</Text>
    </View>
  )
}

const radiusOf = (size: number, square: boolean) => (square ? Math.round(size * AVATAR_SCALE.squareRadius) : size / 2)

const styles = StyleSheet.create((theme) => ({
  box: (size: number, square: boolean) => ({ width: size, height: size, borderRadius: radiusOf(size, square) }),
  fallback: { backgroundColor: theme.colors.t1, alignItems: 'center', justifyContent: 'center' },
  initial: (size: number, square: boolean) => ({
    color: theme.colors.bg,
    fontSize: Math.round(size * (square ? AVATAR_SCALE.squareInitial : AVATAR_SCALE.roundInitial)),
    lineHeight: size,
    ...fontFor(square ? '800' : '700'),
  }),
}))

export default Avatar
