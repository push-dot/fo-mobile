import { useRef } from 'react'
import { View } from 'react-native'
import { WebView } from 'react-native-webview'
import { StyleSheet } from 'react-native-unistyles'
import { Button, Text } from '@/shared/components'
import { API_MOCK, WEB_BASE_URL } from '@/shared/infrastructure'
import { BLANK_PAGE, DETAIL_FAILED, DETAIL_RETRY } from '../constants'
import { useDetailBoot, useDetailBridge, useDetailInjections, useDetailLoading, useDetailNavigation } from '../hooks'
import type { DetailWebViewProps } from '../types'
import { detailUrl, originPattern } from '../utils'
import DetailLoading from './detail-loading'

const DetailWebView = ({ path, token, from, seed, onBridge, inset, onScroll }: DetailWebViewProps) => {
  const ref = useRef<WebView<object>>(null)
  const { mode, zoom, applyZoom, boot } = useDetailBoot()
  const { loading, failed, attempt, done, fail, retry } = useDetailLoading(path)
  const { seedRef, injected } = useDetailInjections(ref, { path, token, seed, applyZoom, inset })
  const onNavigate = useDetailNavigation()
  const onMessage = useDetailBridge(ref, { path, token, seedRef, done, fail, onBridge })

  return (
    <View style={styles.screen}>
      <WebView<object>
        ref={ref}
        key={`${mode}:${attempt}`}
        source={{ uri: detailUrl(WEB_BASE_URL, path, mode, API_MOCK, from) }}
        injectedJavaScriptBeforeContentLoaded={boot}
        injectedJavaScript={injected}
        onScroll={onScroll}
        textZoom={zoom}
        onMessage={onMessage}
        onShouldStartLoadWithRequest={onNavigate}
        onError={fail}
        onContentProcessDidTerminate={() => ref.current?.reload()}
        onRenderProcessGone={fail}
        style={styles.web}
        originWhitelist={[originPattern(WEB_BASE_URL), BLANK_PAGE]}
        setSupportMultipleWindows={false}
      />
      {loading && !failed ? <DetailLoading /> : null}
      {failed ? (
        <View style={styles.failed}>
          <Text v="b2" color="t3">
            {DETAIL_FAILED}
          </Text>
          <Button label={DETAIL_RETRY} variant="secondary" size="sm" icon="retry" onPress={retry} />
        </View>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  failed: { position: 'absolute', inset: 0, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.bg, gap: theme.spacing[4] },
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  web: { backgroundColor: theme.colors.bg },
}))

export default DetailWebView
