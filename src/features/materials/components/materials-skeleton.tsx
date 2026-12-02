import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Skeleton } from '@/shared/components'
import { LIST_LOADING, SKELETON_LINES, MATERIALS_SKELETON_LAYOUT } from '../constants'
import { radius } from '@/theme'

const MaterialsSkeleton = () => (
  <View accessible accessibilityRole="progressbar" accessibilityLabel={LIST_LOADING}>
    <View style={styles.head}>
      <Skeleton width={MATERIALS_SKELETON_LAYOUT.skeletonWidth} height={MATERIALS_SKELETON_LAYOUT.skeletonHeight} />
    </View>
    {SKELETON_LINES.map(([title, sub], i) => (
      <View key={i} style={styles.row}>
        <Skeleton width={MATERIALS_SKELETON_LAYOUT.skeletonWidth2} height={MATERIALS_SKELETON_LAYOUT.skeletonHeight2} radius={radius.sm} />
        <View style={styles.text}>
          <Skeleton width={title} height={MATERIALS_SKELETON_LAYOUT.skeletonHeight3} />
          <Skeleton width={sub} height={MATERIALS_SKELETON_LAYOUT.skeletonHeight} />
        </View>
        <Skeleton width={MATERIALS_SKELETON_LAYOUT.skeletonWidth3} height={MATERIALS_SKELETON_LAYOUT.skeletonHeight4} radius={radius.chip} />
      </View>
    ))}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  head: { paddingTop: MATERIALS_SKELETON_LAYOUT.headPaddingTop, paddingBottom: MATERIALS_SKELETON_LAYOUT.headPaddingBottom, paddingHorizontal: theme.spacing[5] },
  row: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[3], minHeight: MATERIALS_SKELETON_LAYOUT.rowMinHeight, paddingVertical: MATERIALS_SKELETON_LAYOUT.rowPaddingVertical, paddingLeft: theme.spacing[5], paddingRight: theme.spacing[4] },
  text: { flex: 1, gap: theme.spacing[2] },
}))

export default MaterialsSkeleton
