import type { JobCategory } from '@push/api-client'
import { router } from 'expo-router'
import { useEffect, useState } from 'react'
import { nativeBarItems } from '@/shared/components'
import { shareMessage, WEB_BASE_URL } from '@/shared/infrastructure'
import { toggle } from '@/shared/utils'
import { profilePath, ROUTES } from '@/shared/navigation/routes'
import { useFilteredProfileCount, useFollow, useProfile, useProfileFeed, useSendOffer, useSentOfferCount } from './api/hooks'
import { FOLLOW, FOLLOWING, HUB_FILTER_ROUTE, OFFER_SENT, OFFER_SYMBOL, PEOPLE_TAB, PROPOSAL_ROUTE, PROPOSAL_TITLE, SHARE, SHARE_SYMBOL, SHOW_PROFILES, SHOW_PROFILES_COUNT } from './constants'
import { useHubFilterStore } from './stores'
import type { ProfileBarState, ProfileViewer, SheetFilters } from './types'
import { countLabel, filterSummary } from './utils/filters'
import { offerState, viewerCanOffer } from './utils/offer-state'
import { profileShareMessage } from './utils/share-message'


export const useHubFeed = (viewerId: string | null) => {
  const category = useHubFilterStore((s) => s.category)
  const sheet = useHubFilterStore((s) => s.sheet)
  const setCategory = useHubFilterStore((s) => s.setCategory)
  const reset = useHubFilterStore((s) => s.reset)
  const list = useProfileFeed(category, sheet)
  return {
    category,
    pickAll: () => setCategory([]),
    pick: (key: JobCategory) => setCategory(toggle(category, key)),
    reset,
    summary: filterSummary(sheet),
    list,
    openMine: viewerId ? () => router.push(profilePath(viewerId)) : null,
    openSearch: () => router.push({ pathname: ROUTES.search, params: { tab: PEOPLE_TAB } }),
    openFilter: () => router.push(HUB_FILTER_ROUTE),
  }
}

export const useHubFilterDraft = () => {
  const category = useHubFilterStore((s) => s.category)
  const setSheet = useHubFilterStore((s) => s.setSheet)
  const [draft, setDraft] = useState<SheetFilters>(() => useHubFilterStore.getState().sheet)
  const total = useFilteredProfileCount(category, draft)
  const sent = useSentOfferCount()
  const apply = () => {
    setSheet(draft)
    router.back()
  }
  return { draft, setDraft, sent, label: total === undefined ? SHOW_PROFILES : countLabel(SHOW_PROFILES_COUNT, total), apply }
}

export const useProposal = (userId: string | undefined) => {
  const profile = useProfile(userId ?? '')
  const [message, setMessage] = useState('')
  const [error, setError] = useState<string | null>(null)
  const send = useSendOffer(userId ?? '', message, () => router.back(), setError)

  useEffect(() => {
    if (!userId) router.back()
  }, [userId])

  return { profile: profile.data, message, setMessage, error, setError, send: () => send.mutate(), disabled: !message.trim() || send.isPending }
}

export const useProfileDetail = (id: string, viewer: ProfileViewer) => {
  const { data: profile, dataUpdatedAt } = useProfile(id)
  const follow = useFollow(id)
  const following = follow.isPending ? follow.variables : !!profile?.following
  const self = viewer.id === id
  const offer = self ? 'hidden' : offerState(profile, viewerCanOffer(viewer.user, viewer.verified))
  return {
    profile,
    dataUpdatedAt,
    self,
    following,
    offer,
    toggleFollow: () => follow.mutate(!following),
    share: () => void shareMessage({ message: profileShareMessage(WEB_BASE_URL, id, profile) }),
    propose: () => router.push({ pathname: PROPOSAL_ROUTE, params: { userId: id } }),
  }
}

export const useProfileBarItems = (d: ProfileBarState) =>
  nativeBarItems
    ? [
        ...(d.self ? [] : [{ type: 'button' as const, label: d.following ? FOLLOWING : FOLLOW, disabled: !d.profile, onPress: d.toggleFollow }]),
        { type: 'button' as const, label: SHARE, icon: { type: 'sfSymbol' as const, name: SHARE_SYMBOL }, onPress: d.share },
        ...(d.offer === 'hidden'
          ? []
          : [{ type: 'button' as const, label: d.offer === 'sent' ? OFFER_SENT : PROPOSAL_TITLE, icon: { type: 'sfSymbol' as const, name: OFFER_SYMBOL }, disabled: d.offer === 'sent', onPress: d.propose }]),
      ]
    : undefined
