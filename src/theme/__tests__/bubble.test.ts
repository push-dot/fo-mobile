import { describe, expect, it } from 'vitest'
import { bubbleChipFill, bubbleFill } from '../tokens'

describe('user bubble fill', () => {
  it('is the chat board audit grey in both schemes', () => {
    expect(bubbleFill).toEqual({ light: '#E1E4E8', dark: '#383C43' })
  })
  it('puts the file chip at the bubble veiled by 8% black (light) or 10% white (dark)', () => {
    const veil = (from: string, to: number, a: number) => {
      const ch = [1, 3, 5].map((i) => Math.round(parseInt(from.slice(i, i + 2), 16) * (1 - a) + to * a))
      return `#${ch.map((n) => n.toString(16).padStart(2, '0')).join('').toUpperCase()}`
    }
    expect(bubbleChipFill.light).toBe(veil(bubbleFill.light, 0, 0.08))
    expect(bubbleChipFill.dark).toBe(veil(bubbleFill.dark, 255, 0.1))
  })
})
