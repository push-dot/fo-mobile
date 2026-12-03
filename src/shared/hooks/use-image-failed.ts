import { useState } from 'react'

export const useImageFailed = (key: string | null | undefined) => {
  const [failedKey, setFailedKey] = useState<string | null | undefined>()
  return [key != null && failedKey === key, () => setFailedKey(key)] as const
}
