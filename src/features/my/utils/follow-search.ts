import type { FollowSearchable } from '../types'

export const followMatches = <T extends FollowSearchable>(people: T[], query: string) => {
  const needle = query.trim().toLocaleLowerCase()
  if (!needle) return people
  return people.filter(
    (person) =>
      person.displayName.toLocaleLowerCase().includes(needle) || person.headline.toLocaleLowerCase().includes(needle),
  )
}
