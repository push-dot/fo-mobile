import { StatusNote } from '@/shared/components'
import type { EmptyProps } from '../types'

const Empty = ({ text, action, onAction }: EmptyProps) => (
  <StatusNote lines={[text]} action={action && onAction ? { label: action, onPress: onAction } : undefined} anchored />
)

export default Empty
