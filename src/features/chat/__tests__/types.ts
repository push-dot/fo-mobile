import type { StreamEvent } from '@push/api-client'

export type ScriptStep<T> = { value: T } | { wait: () => unknown }

export type Wire = {
  type: string
  seq?: number
  at?: string
  turn?: string
  text?: string
  operation?: null
  phase?: string
  since?: string
  name?: string
  state?: string
  summary?: string
  resumable?: boolean
}

export type DataOf<T> = { data: T }

export type TextRow = { text: string }

export type TitledQuestion = { title?: string }

export type TypedRow = { type: string; id?: string }

export type IdRow = { id: string }

export type NamedFile = { name: string }

export type Ref = { current: unknown }

export type SurfaceJson = { surfaceId: string }

export type PartsRow = { parts: TextRow[] }

export type CatalogSchema = { type?: string; items?: { type?: string }; anyOf?: (CatalogSchema & { properties?: Record<string, unknown> })[] }

export type CatalogComponent = { properties: Record<string, CatalogSchema>; required?: string[] }

export type CatalogJson = { components: Record<string, CatalogComponent> }

export type ToolEvent = Extract<StreamEvent, { type: 'tool' }>
