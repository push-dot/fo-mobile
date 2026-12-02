

export type Store = { subscribe: (l: () => void) => () => void; get: () => boolean }
