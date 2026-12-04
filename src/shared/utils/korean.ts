import { HANGUL_SYLLABLE, OBJECT_PARTICLES } from './constants'

export const hasBatchim = (word: string) => {
  const code = word.charCodeAt(word.length - 1) - HANGUL_SYLLABLE.base
  return code >= 0 && code <= HANGUL_SYLLABLE.last && code % HANGUL_SYLLABLE.finals !== 0
}

export const withObjectParticle = (word = '') => `${word}${hasBatchim(word) ? OBJECT_PARTICLES.eul : OBJECT_PARTICLES.reul}`
