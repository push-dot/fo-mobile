import type { ComponentType, ReactNode } from 'react'
import type { NativeStackNavigationOptions } from 'expo-router'

export type ChoiceModalRequest = {
  title: string
  message?: string
  buttons?: boolean
  items?: {
    label: string
    sub?: string
    destructive?: boolean
    chevron?: boolean
    onPress: () => void
  }[]
  form?: {
    options: { label: string; sub?: string }[]
    selected: number[]
    multi?: boolean
    allowEmpty?: boolean
    toggle?: { label: string; on: boolean }
    confirmLabel: (selected: number[], on: boolean) => string
    onConfirm: (selected: number[], on: boolean) => void
  }
  input?: { placeholder: string; confirm: string; keyboardType?: 'default' | 'url'; onSubmit: (text: string) => void }
  confirm?: { label: string; onPress: () => void; secondary?: { label: string; onPress: () => void }; closeLabel?: string }
  onDismiss?: () => void
}

export type ChoiceModalState = { request: ChoiceModalRequest | null }

export type SheetDetents = NativeStackNavigationOptions['sheetAllowedDetents']

export type TabFadeProps = { children: ReactNode }

export type InstantParams = { instant?: string; params?: unknown }

export type InstantOptionsArgs = { route: { params?: unknown } }

export type IdParams = { id: string }

export type BoxParams = { box?: string }

export type ForParams = { for?: string }

export type TabParams = { tab?: string }

export type MyTabParams = { tab?: string; sub?: string }

export type OfferParams = { id: string; box?: string }

export type DetailParams = { id: string; from?: string }

export type PushDocParams = { id: string; jobId?: string }

export type KindParams<K extends string = string> = { kind: K }

export type SectionParams<S extends string = string> = { section: S }

export type KeyParams = { key: string }

export type BotParams = { bot?: string | string[] }

export type BotIdParams = { botId: string }

export type TermParams = { term?: string }

export type PostingParams = { posting?: string }

export type PostingIdParams = { postingId?: string }

export type UserIdParams = { userId?: string }

export type DayParams = { day?: string }

export type MaterialRef = { kind: string; id: string }

export type MaterialDetailParams = MaterialRef & ForParams

export type SystemPathArgs = { path: string; initial: boolean }

export type LazyTabModule = { default: ComponentType }
