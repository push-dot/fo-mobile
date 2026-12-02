import type { PickedFile } from '@/features/sources'
import type { Draft, FileCarrier, RunContext, RunContextCarrier } from '../types'

export const fileOf = (attachment?: string | PickedFile) => (typeof attachment === 'string' || !attachment ? undefined : attachment)

export const nameOf = (attachment?: string | PickedFile) => (typeof attachment === 'string' ? attachment : attachment?.name)

export const withChipMaterial = (draft: Draft | undefined, attachment: string | PickedFile | undefined, context?: RunContext): RunContext | undefined =>
  typeof attachment === 'string' && draft?.chip === attachment && draft.chipId && draft.chipKind
    ? { ...context, materials: [...(context?.materials ?? []), { kind: draft.chipKind, id: draft.chipId }] }
    : context

export const withEvidence = <T extends RunContextCarrier>(run: T, sourceId: string): T => ({ ...run, context: { ...run.context, evidenceIds: [sourceId] } })

export const withoutFile = <T extends FileCarrier>({ file: _, ...rest }: T): Omit<T, 'file'> => rest
