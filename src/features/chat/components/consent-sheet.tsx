import { useIsFocused } from 'expo-router'
import { useEffect, useRef } from 'react'
import { useConsents } from '@/features/consent'
import { CONSENT_ASK_KIND } from '../constants'
import { askConsent } from '../stores'
import type { ConsentSheetProps } from '../types'

const ConsentSheet = ({ kind }: ConsentSheetProps) => {
  const focused = useIsFocused()
  const off = useConsents().data?.referenceData === false
  const askedThisVisit = useRef(false)

  useEffect(() => {
    if (!focused || !off || kind !== CONSENT_ASK_KIND || askedThisVisit.current) return
    askedThisVisit.current = true
    askConsent()
  }, [focused, off, kind])

  return null
}

export default ConsentSheet
