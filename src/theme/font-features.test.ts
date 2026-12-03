import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'

const dir = join(__dirname, '../../assets/fonts')
const FACES = ['Regular', 'Medium', 'SemiBold', 'Bold', 'ExtraBold']

const gsubFeatureLookups = (file: string) => {
  const b = readFileSync(file)
  const tables = b.readUInt16BE(4)
  let gsub = -1
  for (let i = 0; i < tables; i++) if (b.toString('latin1', 12 + i * 16, 16 + i * 16) === 'GSUB') gsub = b.readUInt32BE(20 + i * 16)
  const list = gsub + b.readUInt16BE(gsub + 6)
  const count = b.readUInt16BE(list)
  const out: Record<string, number> = {}
  for (let i = 0; i < count; i++) {
    const tag = b.toString('latin1', list + 2 + i * 6, list + 6 + i * 6)
    const feature = list + b.readUInt16BE(list + 6 + i * 6)
    out[tag] = (out[tag] ?? 0) + b.readUInt16BE(feature + 2)
  }
  return out
}

const HANGUL_SYLLABLES = { first: 0xac00, last: 0xd7a3, count: 11172 }
const COMPAT_JAMO = { first: 0x3131, last: 0x318e }
const BASIC_LATIN = { first: 0x20, last: 0x7e }

const table = (b: Buffer, tag: string) => {
  const tables = b.readUInt16BE(4)
  for (let i = 0; i < tables; i++) if (b.toString('latin1', 12 + i * 16, 16 + i * 16) === tag) return b.readUInt32BE(20 + i * 16)
  return -1
}

const mappedCodePoints = (file: string) => {
  const b = readFileSync(file)
  const cmap = table(b, 'cmap')
  const records = b.readUInt16BE(cmap + 2)
  const found = new Set<number>()
  for (let i = 0; i < records; i++) {
    const sub = cmap + b.readUInt32BE(cmap + 4 + i * 8 + 4)
    if (b.readUInt16BE(sub) !== 4) continue
    const segs = b.readUInt16BE(sub + 6) / 2
    for (let s = 0; s < segs; s++) {
      const end = b.readUInt16BE(sub + 14 + s * 2)
      const start = b.readUInt16BE(sub + 16 + segs * 2 + s * 2)
      for (let c = start; c <= end && c < 0xffff; c++) found.add(c)
    }
  }
  return found
}

const countIn = (found: Set<number>, range: { first: number; last: number }) => {
  let n = 0
  for (let c = range.first; c <= range.last; c++) if (found.has(c)) n++
  return n
}

describe('bundled Noto Sans KR', () => {
  it.each(FACES)('%s has no contextual-alternate or locale space lookups', (face) => {
    const features = gsubFeatureLookups(join(dir, `NotoSansKR-${face}.otf`))
    expect(features.calt).toBe(0)
    expect(features.locl).toBe(0)
  })
})

describe('bundled Noto Sans KR coverage', () => {
  it.each(FACES)('%s keeps every Hangul syllable, compatibility jamo and basic Latin', (face) => {
    const found = mappedCodePoints(join(dir, `NotoSansKR-${face}.otf`))
    expect(countIn(found, HANGUL_SYLLABLES)).toBe(HANGUL_SYLLABLES.count)
    expect(countIn(found, COMPAT_JAMO)).toBe(COMPAT_JAMO.last - COMPAT_JAMO.first + 1)
    expect(countIn(found, BASIC_LATIN)).toBe(BASIC_LATIN.last - BASIC_LATIN.first + 1)
  })
})
