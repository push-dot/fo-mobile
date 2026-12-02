import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Button, SHEET_LAYOUT, SHEET_SLIM_ACTION, sheetSecondaryFill, Sheet, SheetScroll, Spinner, Text } from '@/shared/components'
import { useSheetScrollMax } from '@/shared/hooks/use-sheet-scroll-max'
import { useThemeMode } from '@/theme'
import { useMaterialDetail } from '../api/hooks'
import { LOAD_ERROR, OPEN_LABEL, PM8_MDET_HEAD, SEND_LABEL } from '../constants'
import { useOpenMaterial, useSendFromDetail } from '../hooks'
import type { MaterialDetailPageProps } from '../types'
import { detailFacts, detailTitle } from '../utils/material-view'
import MaterialFacts from './material-facts'

const MaterialDetailPage = ({ kind, id, forBot }: MaterialDetailPageProps) => {
  const detail = useMaterialDetail(kind, id)
  const now = new Date()
  const bound = useSheetScrollMax()
  const open = useOpenMaterial()
  const send = useSendFromDetail(forBot)
  const secondaryFill = sheetSecondaryFill(Platform.OS === 'ios', useThemeMode() === 'dark')

  const m = detail.data?.material
  if (!m) {
    return (
      <Sheet>
        {detail.isError ? (
          <View accessibilityRole="alert" style={styles.error}>
            <Text v="b2" color="t3">
              {LOAD_ERROR.title}
            </Text>
            <Button label={LOAD_ERROR.retry} variant="secondary" size="sm" onPress={detail.refetch} />
          </View>
        ) : (
          <View style={styles.loading}>
            <Spinner />
          </View>
        )}
      </Sheet>
    )
  }

  return (
    <Sheet gap={SHEET_LAYOUT.gap} layout={{ topGap: SHEET_LAYOUT.topGap, bottomExtra: SHEET_LAYOUT.bottomExtra, slimAction: true }} onLayout={bound.onSheetLayout}>
      <View style={styles.head}>
        <Text v="h3" weight="600" accessibilityRole="header" style={styles.title}>
          {detailTitle(m)}
        </Text>
      </View>
      <SheetScroll style={styles.scroll(bound.maxHeight)} onLayout={bound.onScrollLayout}>
        <MaterialFacts facts={detailFacts(m, detail.data?.usedBy ?? [], now)} />
      </SheetScroll>
      <View style={styles.buttons}>
        <Button label={OPEN_LABEL[m.kind]} variant="secondary" onPress={() => open(m)} style={[styles.slim, secondaryFill ? styles.fill(secondaryFill) : null]} />
        <Button label={SEND_LABEL} onPress={() => send(m)} style={styles.slim} />
      </View>
    </Sheet>
  )
}

const styles = StyleSheet.create((theme) => ({
  error: { alignItems: 'center', gap: theme.spacing[3], paddingVertical: theme.spacing[4] },
  loading: { alignItems: 'center', paddingVertical: theme.spacing[4] },
  head: { minHeight: PM8_MDET_HEAD.minHeight, justifyContent: 'center' },
  title: { textAlign: 'center' },
  scroll: (maxHeight: number) => ({ maxHeight }),
  buttons: { flexDirection: 'row', gap: theme.spacing[2], marginTop: SHEET_LAYOUT.buttonsTop },
  slim: { flex: 1, ...SHEET_SLIM_ACTION },
  fill: (backgroundColor: string) => ({ backgroundColor }),
}))

export default MaterialDetailPage
