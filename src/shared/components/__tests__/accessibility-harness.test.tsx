import { render } from '@testing-library/react'
import { Pressable, View } from 'react-native'
import { violationsOf } from '@/shared/__tests__/axe'
import { describe, expect, it } from 'vitest'

describe('screen accessibility check', () => {
  it('flags a button with no accessible name', async () => {
    const { container } = render(
      <Pressable accessibilityRole="button">
        <View />
      </Pressable>,
    )
    expect(await violationsOf(container)).toContain('button-name')
  })

  it('accepts the same button once it has a label', async () => {
    const { container } = render(
      <Pressable accessibilityRole="button" accessibilityLabel="닫기">
        <View />
      </Pressable>,
    )
    expect(await violationsOf(container)).toEqual([])
  })
})
