export const emptyFieldHeight = (value: string, lineHeight: number, fontScale: number) => (value ? undefined : lineHeight * fontScale)

export const composerFontScale = (xl: boolean, system: number) => (xl ? 1 : system)
