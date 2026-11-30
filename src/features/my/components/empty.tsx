import { StatusNote } from '@/shared/components'

type Props = { text: string; action?: string; onAction?: () => void }

const Empty = ({ text, action, onAction }: Props) => (
  <StatusNote lines={[text]} action={action && onAction ? { label: action, onPress: onAction } : undefined} anchored />
)

export default Empty
