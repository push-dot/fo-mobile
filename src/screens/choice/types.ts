import type { StyleProp, ViewStyle, PressableProps } from 'react-native'
import type { ChoiceModalRequest } from '@/shared/navigation'
import type { ReactNode } from 'react'

export type ChoiceItems = NonNullable<ChoiceModalRequest['items']>

export type ChoiceForm = NonNullable<ChoiceModalRequest['form']>

export type ChoiceRun = (onPress: () => void) => void

export type ChoiceSecondaryStyle = StyleProp<ViewStyle>

export type ChoiceConfirm = { label: string; onPress: () => void; disabled?: boolean }

export type ChoiceButtonsProps = { items: ChoiceItems; run: ChoiceRun; secondaryStyle: ChoiceSecondaryStyle }

export type ChoiceFormProps = { form: ChoiceForm; selected: number[]; onToggleOption: (i: number) => void; on: boolean; onToggle: (on: boolean) => void }

export type ChoiceItemsProps = { items: ChoiceItems; run: ChoiceRun }

export type ChoiceMarkProps = { checked: boolean; multi: boolean }

export type ChoicePairProps = { closeLabel: string; onClose: () => void; label: string; onPress: () => void; secondaryStyle: ChoiceSecondaryStyle }

export type ChoiceRowProps = Omit<PressableProps, 'style' | 'children'> & { last: boolean; mark?: boolean; children: ReactNode }
