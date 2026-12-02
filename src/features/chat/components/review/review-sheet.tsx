import { router } from 'expo-router'
import { useEffect, useRef } from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { CHOICE_HANDOFF_MS } from '@/shared/navigation'
import { iosMaterial } from '@/theme'
import { useReviewPage } from '../../stores'
import { REVIEW_TITLE, REVIEW_SHEET_LAYOUT } from '../../constants'
import { reviewRows } from '../../utils/review-doc'
import { pullsUp } from '../../utils/review-rows'
import PageModal from '../page-modal'
import ReviewChanged from './review-changed'
import ReviewFooter from './review-footer'
import ReviewPlain from './review-plain'

const ReviewSheet = () => {
  const request = useReviewPage((s) => s.request)
  const picked = useRef(false)
  const latest = useRef(request)
  useEffect(() => {
    latest.current = request
  }, [request])
  const mounted = useRef(false)
  useEffect(() => {
    if (!request) router.back()
  }, [request])
  useEffect(() => {
    mounted.current = true
    return () => {
      mounted.current = false
      queueMicrotask(() => {
        if (!mounted.current && !picked.current) latest.current?.onDismiss?.()
      })
    }
  }, [])
  if (!request) return null
  const run = (onPress?: () => void) => {
    if (picked.current || !onPress) return
    picked.current = true
    router.back()
    setTimeout(onPress, CHOICE_HANDOFF_MS)
  }
  const rows = reviewRows(request.lines)
  return (
    <PageModal
      title={REVIEW_TITLE}
      sheet
      closeFilled
      fadeAbove={REVIEW_SHEET_LAYOUT.sheetFadeAbove}
      footer={request.apply ? <ReviewFooter onUndo={() => run(request.undo)} onApply={() => run(request.apply)} /> : undefined}
    >
      <View style={styles.card}>
        {rows.map((row, i) => (row.sign ? <ReviewChanged key={i} row={row} pull={pullsUp(rows, i)} /> : <ReviewPlain key={i} row={row} />))}
      </View>
    </PageModal>
  )
}

const styles = StyleSheet.create((theme) => ({
  card: {
    marginHorizontal: theme.spacing[4],
    marginTop: theme.spacing[1],
    paddingTop: theme.spacing[5],
    paddingBottom: REVIEW_SHEET_LAYOUT.cardPaddingBottom,
    paddingHorizontal: REVIEW_SHEET_LAYOUT.cardPaddingHorizontal,
    borderRadius: REVIEW_SHEET_LAYOUT.cardBorderRadius,
    gap: theme.spacing[1],
    backgroundColor: theme.mode === 'dark' ? iosMaterial.dark : theme.colors.card,
  },
}))

export default ReviewSheet
