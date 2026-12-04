import { Image } from 'expo-image'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { assetUrl } from '@/shared/infrastructure'
import { useImageFailed } from '@/shared/hooks/use-image-failed'
import { givenName } from '@/shared/utils'
import { avatarTextSize } from '../utils'
import type { AvatarProps } from '../types'
import { AVATAR_LAYOUT } from '../constants'

const Avatar = ({
  name,
  url,
  size = AVATAR_LAYOUT.defaultSize,
}: AvatarProps) => {
  const [failed, fail] = useImageFailed(url)
  return url && !failed ? (
    <Image source={{ uri: assetUrl(url) }} style={styles.image(size)} cachePolicy="memory-disk" onError={fail} accessibilityIgnoresInvertColors />
  ) : (
    <View style={styles.fallback(size)}>
      <Text weight="700" style={styles.initial(size)}>
        {givenName(name)}
      </Text>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  image: (size: number) => ({ width: size, height: size, borderRadius: size / 2 }),
  fallback: (size: number) => ({
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: theme.colors.t1,
    alignItems: 'center',
    justifyContent: 'center',
  }),
  initial: (size: number) => ({ color: theme.colors.bg, fontSize: avatarTextSize(size), lineHeight: Math.round(size * AVATAR_LAYOUT.initialLineHeight) }),
}))

export default Avatar
