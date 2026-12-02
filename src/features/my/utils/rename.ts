import { extensionOf } from '@/shared/utils'

export const renamedFileName = (next: string, fileName: string) => `${next}${extensionOf(fileName)}`
