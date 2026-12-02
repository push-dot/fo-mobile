import { describe, expect, it } from 'vitest'
import { listSizeOf } from '../utils/material-view'

describe('listSizeOf', () => {
  it('draws MaterialsXL from the harness XL size, not only from 1.3', () => {
    expect(listSizeOf(1.235)).toBe(listSizeOf(1.5))
    expect(listSizeOf(1.235)).not.toBe(listSizeOf(1))
    expect(listSizeOf(1.15)).toBe(listSizeOf(1))
  })
})
