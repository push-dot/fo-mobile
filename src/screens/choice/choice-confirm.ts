import type { ChoiceModalRequest } from '@/shared/navigation'
import type { ChoiceConfirm } from './types'

export const choiceConfirm = (request: ChoiceModalRequest, selected: number[], on: boolean, text: string): ChoiceConfirm | undefined => {
  const { form, input } = request
  if (form) return { label: form.confirmLabel(selected, on), onPress: () => form.onConfirm(selected, on), disabled: !form.allowEmpty && !selected.length }
  if (input) return { label: input.confirm, onPress: () => input.onSubmit(text.trim()), disabled: !text.trim() }
  return request.confirm
}

export const toggleChoice = (current: number[], i: number, multi: boolean | undefined) =>
  multi ? (current.includes(i) ? current.filter((x) => x !== i) : [...current, i]) : [i]
