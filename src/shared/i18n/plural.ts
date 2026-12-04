export const plural = (count: number, one: string, many = `${one}s`) => (count === 1 ? one : many)
