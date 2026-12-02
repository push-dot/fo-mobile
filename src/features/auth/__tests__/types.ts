import type { ReactElement, ReactNode } from 'react'

export type Props = { children?: ReactNode; style?: unknown; v?: string }
export type Node = ReactElement<Props>
