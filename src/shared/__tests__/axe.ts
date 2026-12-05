import axe from 'axe-core'

export const violationsOf = async (container: Element) => {
  const { violations } = await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })
  return violations.map((violation) => violation.id)
}
