import { HANGUL_FINALS, HANGUL_LAST, HANGUL_START, MY_TEXT as T } from '../constants'

const hasBatchim = (word: string) => {
  const code = word.charCodeAt(word.length - 1) - HANGUL_START
  return code >= 0 && code <= HANGUL_LAST && code % HANGUL_FINALS !== 0
}

export const objectParticle = (word: string) => (hasBatchim(word) ? T.particleEul : T.particleReul)
