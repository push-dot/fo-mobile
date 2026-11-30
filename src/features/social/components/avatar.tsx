import { Image } from 'expo-image'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '../../../shared/components'
import { assetUrl } from '../../../shared/utility'
import { fontFor } from '../../../theme'
import type { SocialAuthorView } from '../types'
import { authorInitial } from '../utils'

const radius = (size: number, square: boolean) => (square ? Math.round(size * 0.28) : size / 2)

const Avatar = ({ author, size }: { author: SocialAuthorView; size: number }) => {
  if (author.avatarUrl) {
    return <Image source={assetUrl(author.avatarUrl)} style={styles.image(size, author.company)} cachePolicy="memory-disk" accessibilityIgnoresInvertColors />
  }
  return (
    <View style={styles.fallback(size, author.company)}>
      <Text style={styles.initial(size, author.company)}>{authorInitial(author)}</Text>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  image: (size: number, square: boolean) => ({ width: size, height: size, borderRadius: radius(size, square) }),
  fallback: (size: number, square: boolean) => ({
    width: size,
    height: size,
    borderRadius: radius(size, square),
    backgroundColor: theme.colors.t1,
    alignItems: 'center',
    justifyContent: 'center',
  }),
  initial: (size: number, square: boolean) => ({
    color: theme.colors.bg,
    fontSize: Math.round(size * (square ? 0.4 : 0.36)),
    lineHeight: size,
    ...fontFor(square ? '800' : '700'),
  }),
}))

export default Avatar
