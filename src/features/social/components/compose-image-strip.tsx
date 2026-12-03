import { Image } from 'expo-image'
import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Icon, Text } from '@/shared/components'
import { onAccent } from '@/theme'
import { COMPOSE_IMAGE, MAX_IMAGES, PHOTO_ADD_PREFIX, PHOTO_PREFIX, PHOTO_REMOVE_SUFFIX, COMPOSE_IMAGE_STRIP_LAYOUT } from '../constants'
import type { ComposeImageStripProps } from '../types'

const ComposeImageStrip = ({ images, canAdd, onAdd, onRemove }: ComposeImageStripProps) => (
  <View style={styles.images}>
    {images.map((a, i) => (
      <View key={a.uri}>
        <Image source={a.uri} contentFit="cover" style={styles.image} accessibilityLabel={`${PHOTO_PREFIX}${i + 1}`} accessibilityIgnoresInvertColors />
        <Pressable accessibilityRole="button" accessibilityLabel={`${PHOTO_PREFIX}${i + 1}${PHOTO_REMOVE_SUFFIX}`} onPress={() => onRemove(a.uri)} hitSlop={COMPOSE_IMAGE_STRIP_LAYOUT.pressableHitSlop} style={styles.remove}>
          <Icon name="x" size={COMPOSE_IMAGE_STRIP_LAYOUT.xIconSize} color={onAccent} />
        </Pressable>
      </View>
    ))}
    {canAdd ? (
      <Pressable accessibilityRole="button" accessibilityLabel={`${PHOTO_ADD_PREFIX}${images.length}/${MAX_IMAGES}`} onPress={onAdd}>
        <View style={styles.add}>
          <Icon name="plus" size={COMPOSE_IMAGE_STRIP_LAYOUT.plusIconSize} color="t1" />
          <Text v="c2" weight="700" color="t1">
            {images.length}/{MAX_IMAGES}
          </Text>
        </View>
      </Pressable>
    ) : null}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  images: { flexDirection: 'row', gap: theme.spacing[2], alignItems: 'center' },
  image: { width: COMPOSE_IMAGE.size, height: COMPOSE_IMAGE.size, borderRadius: COMPOSE_IMAGE.radius, backgroundColor: theme.colors.fill2 },
  remove: {
    position: 'absolute',
    top: COMPOSE_IMAGE.removeInset,
    right: COMPOSE_IMAGE.removeInset,
    width: COMPOSE_IMAGE.remove,
    height: COMPOSE_IMAGE.remove,
    borderRadius: COMPOSE_IMAGE.remove / 2,
    backgroundColor: theme.colors.scrim,
    alignItems: 'center',
    justifyContent: 'center',
  },
  add: {
    width: COMPOSE_IMAGE.size,
    height: COMPOSE_IMAGE.size,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.fill,
    alignItems: 'center',
    justifyContent: 'center',
    gap: COMPOSE_IMAGE_STRIP_LAYOUT.addGap,
  },
}))

export default ComposeImageStrip
