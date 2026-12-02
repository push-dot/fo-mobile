import { useNavigation } from 'expo-router'
import { useEffect, useState } from 'react'
import { KeyboardAvoidingView, Platform, ScrollView, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { useDebouncedQuery } from '@/shared/hooks/use-debounced-query'
import { useHardwareBack } from '@/shared/navigation'
import { isXlBoardText } from '@/shared/utils'
import { useBots, useDeleteBot } from '../../api/hooks'
import { CREATE_LABEL, CREATING_LABEL, SEARCH_DEBOUNCE_MS, BOT_NEW_FORM_LAYOUT } from '../../constants'
import { useBotErrorToast, useConfirmDeleteBot, useCreateBotFlow, useLinkFlow, usePostingPreset, usePostingRows } from '../../hooks'
import type { BotId, BotNewProps, CompanyBot, PostingPick } from '../../types'
import {
  afterLimitDelete,
  chooseColor,
  clearPosting,
  closeSearch,
  ctaEnabled,
  focusSearch,
  initialForm,
  isSearchPhase,
  onPostingChosen,
  pickPosting,
  postingOf,
  typeQuery,
} from '../../utils'
import BotLimitDelete from './bot-limit-delete'
import BotNewCta from './bot-new-cta'
import BotNewHeader from './bot-new-header'
import BotPreview from './bot-preview'
import ColorSwatches from './color-swatches'
import LimitView from './limit-view'
import PostingField from './posting-field'
import PostingSearch from './posting-search'

const BotNewForm = ({ postingId, onClose, onOpenBot, onUpgrade, onConsentRequired }: BotNewProps) => {
  const insets = useSafeAreaInsets()
  const window = useWindowDimensions()
  const xl = isXlBoardText(window.fontScale)
  const [sheetBottom, setSheetBottom] = useState(window.height)
  const [form, setForm] = useState(initialForm)
  const [organizing, setOrganizing] = useState(false)
  const { q: debounced, setText } = useDebouncedQuery(SEARCH_DEBOUNCE_MS)
  const bots = useBots()
  const removeBot = useDeleteBot({ onError: useBotErrorToast() })
  const confirmDelete = useConfirmDeleteBot()
  const flow = useCreateBotFlow({ setForm, onOpenBot, onConsentRequired })
  const { rows, loading } = usePostingRows(form, debounced)
  useLinkFlow(form, setForm, debounced)
  usePostingPreset(postingId, setForm, onOpenBot)
  const companyBots = (bots.data ?? []).filter((bot): bot is CompanyBot => bot.kind === 'company')
  const phase = form.phase
  const creating = phase.kind === 'creating'
  const navigation = useNavigation()

  useEffect(() => {
    navigation.setOptions({ gestureEnabled: !creating })
  }, [navigation, creating])
  useHardwareBack(creating ? () => undefined : null)

  const onDeleteBot = (bot: CompanyBot) =>
    confirmDelete(bot.name, () => {
      void removeBot(bot)
        .then(() => {
          setOrganizing(false)
          setForm((current) => afterLimitDelete(current, flow.limitFrom.current))
        })
        .catch(() => undefined)
    })

  const choose = (posting: PostingPick) => {
    const choice = onPostingChosen(companyBots.find((bot) => bot.postingId === posting.postingId) ?? null, posting)
    if (choice.type === 'open') onOpenBot(choice.botId as BotId)
    else setForm((current) => pickPosting(current, choice.posting))
  }

  const onType = (text: string) => {
    setText(text)
    setForm((current) => typeQuery(current, text))
  }

  const body = () => {
    if (phase.kind === 'limit' && organizing) return <BotLimitDelete bots={companyBots} onDelete={onDeleteBot} />
    if (phase.kind === 'limit') return <LimitView limit={bots.limit} onUpgrade={onUpgrade} onOrganize={() => setOrganizing(true)} />
    if (isSearchPhase(phase)) {
      return <PostingSearch phase={phase} rows={rows} loading={loading} xl={xl} onType={onType} onChoose={choose} onClose={() => setForm(closeSearch)} />
    }
    return (
      <>
        <ScrollView keyboardShouldPersistTaps="handled" style={styles.flex} contentContainerStyle={styles.mainContent}>
          <BotPreview color={form.color} posting={postingOf(phase)} creating={creating} xl={xl} />
          <View style={styles.swatchWrap}>
            <ColorSwatches color={form.color} onPick={(next) => setForm((current) => chooseColor(current, next))} />
          </View>
        </ScrollView>
        <View>
          <View style={styles.fieldWrap}>
            <PostingField posting={postingOf(phase)} creating={creating} xl={xl} onFocus={() => setForm(focusSearch)} onClear={() => setForm(clearPosting)} />
          </View>
          <View style={styles.footer(insets.bottom)}>
            <BotNewCta xl={xl} enabled={ctaEnabled(phase)} busy={creating} label={creating ? CREATING_LABEL : CREATE_LABEL} onPress={() => void flow.run(form)} />
          </View>
        </View>
      </>
    )
  }

  return (
    <View style={styles.screen}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior="padding"
        keyboardVerticalOffset={Platform.OS === 'ios' ? window.height - sheetBottom : 0}
        onLayout={(e) => setSheetBottom(e.nativeEvent.layout.y + e.nativeEvent.layout.height)}
      >
        <BotNewHeader organizing={organizing} closeDisabled={creating} xl={xl} onBack={() => setOrganizing(false)} onClose={onClose} />
        {body()}
      </KeyboardAvoidingView>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  footer: (insetBottom: number) => ({ gap: theme.spacing[2], paddingTop: theme.spacing[1], paddingHorizontal: theme.spacing[4], paddingBottom: insetBottom + theme.spacing[2] }),
  mainContent: { flexGrow: 1, gap: BOT_NEW_FORM_LAYOUT.mainContentGap, paddingTop: theme.spacing[1] },
  swatchWrap: { marginBottom: 'auto' },
  fieldWrap: { paddingTop: BOT_NEW_FORM_LAYOUT.fieldWrapPaddingTop, paddingBottom: theme.spacing[3] },
}))

export default BotNewForm
