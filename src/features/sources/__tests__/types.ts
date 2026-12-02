export type MutationStub = { mutationFn: (v: unknown) => Promise<unknown>; onSuccess: (r: unknown, v: unknown) => Promise<unknown> }
