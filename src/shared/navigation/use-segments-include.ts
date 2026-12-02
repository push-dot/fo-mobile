import { useSegments } from 'expo-router'

export const useSegmentsInclude = (names: readonly string[]) => {
  const segments = useSegments() as string[]
  return names.some((name) => segments.includes(name))
}
