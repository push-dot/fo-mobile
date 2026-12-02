import { ScrollView, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { CREATE_ERROR_BODY, LINK_BAD, SEARCH_EMPTY, POSTING_SEARCH_BAR, POSTING_SEARCH_LAYOUT } from '../../constants'
import type { PostingSearchProps } from '../../types'
import { asLink, fieldValue, linkWaitUrl } from '../../utils'
import LinkResult from './link-result'
import PostingResult from './posting-result'
import SearchInputBar from './search-input-bar'

const PostingSearch = ({ phase, rows, loading, xl, onType, onChoose, onClose }: PostingSearchProps) => {
  const query = phase.kind === 'searching' ? phase.query : ''
  const typed = !!query && !asLink(query)
  const linkWait = linkWaitUrl(phase) !== null
  const showRows = phase.kind === 'searching' && typed && rows.length > 0
  const noResults = phase.kind === 'searching' && typed && !loading && rows.length === 0
  const keepTop = showRows || linkWait || phase.kind === 'linkOk'
  return (
    <>
      <ScrollView keyboardShouldPersistTaps="handled" style={styles.flex} contentContainerStyle={styles.searchContent(noResults ? 'center' : keepTop ? 'flex-start' : 'flex-end')}>
        {noResults ? <Text color="t3" style={[styles.note, styles.noteFlush]}>{SEARCH_EMPTY}</Text> : null}
        {showRows ? rows.map((row) => <PostingResult key={row.postingId} row={row} query={query.trim()} onPress={onChoose} />) : null}
        {linkWait ? (
          <View style={styles.linkWait}>
            <View style={styles.bar('70%')} />
            <View style={styles.bar('45%')} />
          </View>
        ) : null}
        {phase.kind === 'linkBad' ? <Text lineBreakStrategyIOS="hangul-word" style={styles.note}>{LINK_BAD}</Text> : null}
        {phase.kind === 'linkRetry' ? <Text color="t3" lineBreakStrategyIOS="hangul-word" style={styles.note}>{CREATE_ERROR_BODY}</Text> : null}
        {phase.kind === 'linkOk' ? <LinkResult posting={phase.posting} meta={phase.meta} host={phase.host} onPress={onChoose} /> : null}
      </ScrollView>
      <SearchInputBar value={fieldValue(phase)} waiting={linkWait} xl={xl} onChange={onType} onClose={onClose} />
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  note: { textAlign: 'center', paddingHorizontal: POSTING_SEARCH_LAYOUT.notePaddingHorizontal, paddingBottom: POSTING_SEARCH_LAYOUT.notePaddingBottom, fontSize: theme.type.b2.fontSize, lineHeight: theme.type.b2.lineHeight },
  noteFlush: { paddingBottom: 0 },
  searchContent: (justifyContent: 'center' | 'flex-start' | 'flex-end') => ({ flexGrow: 1, justifyContent }),
  linkWait: { gap: theme.spacing[2], paddingTop: POSTING_SEARCH_LAYOUT.linkWaitPaddingTop, paddingHorizontal: theme.spacing[5], paddingBottom: POSTING_SEARCH_BAR },
  bar: (width: `${number}%`) => ({ width, height: POSTING_SEARCH_LAYOUT.barHeight, borderRadius: POSTING_SEARCH_BAR, backgroundColor: theme.colors.fill }),
}))

export default PostingSearch
