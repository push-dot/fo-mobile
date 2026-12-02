import { Suspense, createElement, lazy, useEffect } from 'react'
import type { LazyTabModule } from './types'
import TabFade from './tab-fade'
import { useFocusedOnce } from './use-focused-once'

export const lazyTab = (load: () => Promise<LazyTabModule>) => {
  const Screen = lazy(load)
  const Tab = () => {
    'use no memo'
    const seen = useFocusedOnce()
    useEffect(() => {
      void load().catch(() => undefined)
    }, [])
    return seen ? createElement(TabFade, null, createElement(Suspense, { fallback: null }, createElement(Screen))) : null
  }
  return Tab
}
