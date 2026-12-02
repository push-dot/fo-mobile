import { router, useIsFocused } from 'expo-router'
import { contactMissing, contactRequired } from '@push/api-client'
import { useEffect, useRef, useState } from 'react'
import { Alert } from 'react-native'
import { formatNational, fromE164, nationalDigits, toE164 } from '@/features/auth'
import { TOAST_ABOVE } from '@/shared/components'
import { askConfirm } from '@/shared/dialogs/alert'
import { showToast } from '@/shared/stores/toast-store'
import { isEmail, toggle } from '@/shared/utils'
import {
  useApplyDocs,
  useApplyPosting,
  useContact,
  usePostingCount,
  usePostingList,
  usePostingLocations,
  usePosting,
  useProfile,
  useSendContactEmailCode,
  useSendContactPhoneCode,
  useVerifyContactEmail,
  useVerifyContactPhone,
} from './api/hooks'
import { ROUTES } from '@/shared/navigation/routes'
import { NO_MOVE, APPLY_DONE, APPLY_FAILED, CLOSE_LABEL, CONTACT_ROUTE, CONTACT_TAKEN_CLOSE, CONTACT_TAKEN_TITLE, POSTING_SORTS, SHOW_POSTINGS, SHOW_POSTINGS_COUNT } from './constants'
import { useJobListStore } from './stores'
import type { FilterKey, Filters } from './types'
import { applyBody, listQuery } from './api/schemas'
import { splitApplyDocs } from './utils/apply-doc'
import { contactFailureLine, movedToast, phoneTaken, takenCopy } from './utils/contact'
import { countLabel, formatCount } from './utils/filters'
import { initialSido, regionRows } from './utils/regions'
import { skillGroups } from './utils/skills'

export const useContactForm = (postingId: string | undefined) => {
  const contact = useContact().data
  const sendPhoneCode = useSendContactPhoneCode()
  const verifyPhone = useVerifyContactPhone()
  const sendMailCode = useSendContactEmailCode()
  const verifyMail = useVerifyContactEmail()
  const [digits, setDigits] = useState('')
  const [phoneCode, setPhoneCode] = useState('')
  const [phoneSent, setPhoneSent] = useState(false)
  const [phoneError, setPhoneError] = useState<string | null>(null)
  const [email, setEmail] = useState<string | null>(null)
  const [mailCode, setMailCode] = useState('')
  const [mailSentTo, setMailSentTo] = useState<string | null>(null)
  const [mailError, setMailError] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const e164 = toE164(digits)
  const loginEmail = contact?.loginEmail ?? null
  const useLogin = email === null && !!loginEmail
  const typed = (email ?? '').trim()
  const phoneDone = !!contact?.phone
  const emailDone = !!contact?.email
  const focused = useIsFocused()
  const live = useRef(focused)

  useEffect(() => {
    live.current = focused
    return () => {
      live.current = false
    }
  }, [focused])

  useEffect(() => {
    if (!postingId) router.back()
  }, [postingId])

  const run = (job: () => Promise<unknown>) => {
    setBusy(true)
    job().finally(() => setBusy(false))
  }

  const movePhone = (phone: string, code: string) =>
    run(() =>
      verifyPhone
        .mutateAsync({ phone, code, moveDocuments: true })
        .then((result) => showToast({ message: movedToast(result.moved ?? NO_MOVE) }))
        .catch((error: unknown) => setPhoneError(contactFailureLine(error))),
    )

  const sendPhone = () =>
    e164 &&
    run(() =>
      sendPhoneCode
        .mutateAsync(e164)
        .then(() => {
          setPhoneSent(true)
          setPhoneCode('')
          setPhoneError(null)
        })
        .catch((error: unknown) => setPhoneError(contactFailureLine(error))),
    )

  const confirmPhone = () =>
    e164 &&
    run(() =>
      verifyPhone
        .mutateAsync({ phone: e164, code: phoneCode })
        .then(() => setPhoneError(null))
        .catch((error: unknown) => {
          const conflict = phoneTaken(error)
          if (!conflict) return setPhoneError(contactFailureLine(error))
          setPhoneError(null)
          const code = phoneCode
          const copy = takenCopy(conflict.canMoveDocuments)
          askConfirm({ title: CONTACT_TAKEN_TITLE, body: copy.body, cancel: CONTACT_TAKEN_CLOSE, confirm: copy.confirm, onConfirm: () => movePhone(e164, code) })
        }),
    )

  const sendMail = () =>
    run(() =>
      sendMailCode
        .mutateAsync(typed)
        .then((sent) => {
          setMailError(null)
          setMailCode('')
          if (!('verified' in sent)) setMailSentTo(typed)
        })
        .catch((error: unknown) => setMailError(contactFailureLine(error))),
    )

  const confirmMail = () =>
    mailSentTo &&
    run(() =>
      verifyMail
        .mutateAsync({ email: mailSentTo, code: mailCode })
        .then(() => setMailError(null))
        .catch((error: unknown) => setMailError(contactFailureLine(error))),
    )

  const goApply = () => {
    if (live.current) router.replace({ pathname: ROUTES.apply, params: { postingId } })
  }

  const proceed = () => {
    if (emailDone) return goApply()
    const to = loginEmail!
    run(() =>
      sendMailCode
        .mutateAsync(to)
        .then((sent) => {
          setMailError(null)
          setMailCode('')
          if (!('verified' in sent)) {
            setEmail(to)
            setMailSentTo(to)
            return
          }
          goApply()
        })
        .catch((error: unknown) => setMailError(contactFailureLine(error))),
    )
  }

  const changeMail = () => {
    setEmail('')
    setMailSentTo(null)
    setMailCode('')
    setMailError(null)
  }

  const onPhone = (next: string) => {
    setDigits(nationalDigits(next))
    setPhoneSent(false)
    setPhoneCode('')
    setPhoneError(null)
  }

  const onMail = (next: string) => {
    setEmail(next)
    setMailSentTo(null)
    setMailCode('')
    setMailError(null)
  }

  return {
    ready: !!postingId,
    busy,
    canContinue: !busy && phoneDone && (emailDone || useLogin),
    proceed,
    phone: {
      done: phoneDone ? fromE164(contact.phone!) : null,
      value: formatNational(digits),
      onChange: onPhone,
      canSend: !!e164,
      sent: phoneSent,
      code: phoneCode,
      onCode: setPhoneCode,
      error: phoneError,
      send: sendPhone,
      confirm: confirmPhone,
    },
    mail: {
      done: emailDone ? contact.email! : null,
      login: useLogin ? loginEmail : null,
      hasLogin: !!loginEmail,
      value: email ?? '',
      onChange: onMail,
      canSend: isEmail(typed),
      sent: !!mailSentTo,
      sentTo: mailSentTo,
      code: mailCode,
      onCode: setMailCode,
      error: mailError,
      send: sendMail,
      confirm: confirmMail,
      change: changeMail,
    },
  }
}

export const useApplyFlow = (postingId: string | undefined) => {
  const posting = usePosting(postingId ?? '')
  const docs = useApplyDocs(!!postingId).data ?? []
  const { main, extras } = splitApplyDocs(docs)
  const [picked, setPicked] = useState<string>()
  const [extraIds, setExtraIds] = useState<string[]>([])
  const doc = main.find((d) => d.id === picked) ?? main[0]
  const chosen = extras.filter((d) => extraIds.includes(d.id))
  const apply = useApplyPosting(postingId ?? '', () => {
    router.back()
    showToast({ message: APPLY_DONE, tone: 'success', bottom: TOAST_ABOVE.cta })
  })

  useEffect(() => {
    if (!postingId) router.back()
  }, [postingId])

  const contact = useContact()
  const needsContact = contactMissing(contact.data).length > 0 || contactRequired(apply.error) !== null
  useEffect(() => {
    if (postingId && needsContact) router.replace({ pathname: CONTACT_ROUTE, params: { postingId } })
  }, [postingId, needsContact])

  const submit = () =>
    apply.mutate(applyBody(doc, chosen), {
      onError: (error) => {
        if (contactRequired(error)) return
        Alert.alert(APPLY_FAILED.title, APPLY_FAILED.body, [{ text: CLOSE_LABEL, style: 'cancel' }])
      },
    })

  return {
    hidden: !postingId || needsContact,
    posting: posting.data,
    main,
    extras,
    pickedId: doc?.id,
    extraIds,
    pick: setPicked,
    toggleExtra: (id: string) => setExtraIds((prev) => toggle(prev, id)),
    submit,
    pending: apply.isPending,
    disabled: !doc || !contact.data,
  }
}

export const useJobFilterDraft = (kind: FilterKey | null) => {
  const [draft, setDraft] = useState(() => useJobListStore.getState().filters)
  const setFilters = useJobListStore((s) => s.setFilters)
  const total = usePostingCount(draft).data?.page.total

  useEffect(() => {
    if (!kind) router.back()
  }, [kind])

  const apply = () => {
    setFilters(draft)
    router.back()
  }

  return { draft, setDraft, label: total === undefined ? SHOW_POSTINGS : countLabel(SHOW_POSTINGS_COUNT, formatCount(total)), apply }
}

export const useJobList = () => {
  const filters = useJobListStore((s) => s.filters)
  const sort = useJobListStore((s) => s.sort)
  const setFilters = useJobListStore((s) => s.setFilters)
  const setSort = useJobListStore((s) => s.setSort)
  const reset = useJobListStore((s) => s.reset)
  useEffect(() => reset, [reset])
  const query = listQuery(filters, sort)
  const list = usePostingList(query)
  const sortLabel = POSTING_SORTS.find((s) => s.key === sort)?.label ?? POSTING_SORTS[0]!.label
  return { filters, sort, setFilters, setSort, query, total: list.total, isPending: list.isPending, sortLabel }
}

export const useRegionRows = (draft: Filters) => {
  const [sido, setSido] = useState<string>(() => initialSido(draft))
  const counts = usePostingLocations(draft).data ?? []
  return { sido, setSido, rows: regionRows(counts, sido) }
}

export const useSkillGroups = (selected: string[], trending: string[]) => {
  const [q, setQ] = useState('')
  const profile = useProfile()
  return { q, setQ, searching: q.trim().length > 0, ...skillGroups(selected, trending, profile.data?.skills ?? [], q) }
}

