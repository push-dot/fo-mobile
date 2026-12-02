import { View, type DimensionValue } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import type { SkeletonProps } from './types'
import { SKELETON_RADIUS } from './constants'

const Skeleton = ({ width, height, radius = SKELETON_RADIUS }: SkeletonProps) => <View style={styles.bone(width, height, radius)} />

const styles = StyleSheet.create((theme) => ({
  bone: (width: DimensionValue, height: number, radius: number) => ({ width, height, borderRadius: radius, backgroundColor: theme.colors.fill2 }),
}))

export default Skeleton
