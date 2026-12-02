import { HANGUL, OBJECT_PARTICLE } from '../constants'

export const eulReul = (name = '') => `${name}${HANGUL.last.test(name) && (name.charCodeAt(name.length - 1) - HANGUL.base) % HANGUL.jongCount !== 0 ? OBJECT_PARTICLE.eul : OBJECT_PARTICLE.reul}`
