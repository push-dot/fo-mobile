import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { spacing } from '@/theme'
import { IMAGE_GRID, IMAGE_GRID_LAYOUT } from '../constants'
import GridImage from './grid-image'
import type { ImageGridProps } from '../types'

const ImageGrid = ({ urls, row }: ImageGridProps) => {
  const n = Math.min(urls.length, IMAGE_GRID.max)
  if (!n) return null
  const full = row * 2 + spacing[1]
  if (n === 1) return <GridImage url={urls[0]} style={styles.single(full)} />
  if (n === IMAGE_GRID_LAYOUT.pair)
    return (
      <View style={styles.row(Math.round(row * IMAGE_GRID.pairRatio))}>
        <GridImage url={urls[0]} style={styles.flex1} />
        <GridImage url={urls[1]} style={styles.flex1} />
      </View>
    )
  if (n === IMAGE_GRID_LAYOUT.trio)
    return (
      <View style={styles.row(full)}>
        <GridImage url={urls[0]} style={styles.flex2} />
        <View style={styles.column}>
          <GridImage url={urls[1]} style={styles.flex1} />
          <GridImage url={urls[2]} style={styles.flex1} />
        </View>
      </View>
    )
  return (
    <View style={styles.grid}>
      {[0, IMAGE_GRID_LAYOUT.pair].map((r) => (
        <View key={r} style={styles.row(row)}>
          <GridImage url={urls[r]} style={styles.flex1} />
          <GridImage url={urls[r + 1]} style={styles.flex1} />
        </View>
      ))}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  single: (height: number) => ({ width: '100%', height }),
  flex1: { flex: 1 },
  flex2: { flex: IMAGE_GRID_LAYOUT.flex2Flex },
  row: (height: number) => ({ flexDirection: 'row', gap: theme.spacing[1], height }),
  column: { flex: 1, gap: theme.spacing[1] },
  grid: { gap: theme.spacing[1] },
}))

export default ImageGrid
