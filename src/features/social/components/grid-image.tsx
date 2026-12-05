import { Image } from 'expo-image'
import { StyleSheet } from 'react-native-unistyles'
import { assetUrl } from '@/shared/infrastructure'
import { IMAGE_GRID, IMAGE_LABEL } from '../constants'
import type { GridImageProps } from '../types'

const GridImage = ({ url, style }: GridImageProps) => (
  <Image source={assetUrl(url)} contentFit="cover" cachePolicy="memory-disk" recyclingKey={url} accessibilityLabel={IMAGE_LABEL} accessibilityIgnoresInvertColors style={[styles.image, style]} />
)

const styles = StyleSheet.create((theme) => ({
  image: { borderRadius: IMAGE_GRID.radius, backgroundColor: theme.colors.fill2 },
}))

export default GridImage
