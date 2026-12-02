import { needsTerms, type Consent, type Session } from '@push/api-client'
import { router, useFocusEffect, useIsFocused } from 'expo-router'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Alert, Platform } from 'react-native'
import { marketingResult } from '@/features/consent'
import { showToast } from '@/shared/stores/toast-store'
import {
  createPkce,
  DEV_AUTH_TOKEN,
  isAppleSignInAvailable,
  openAuthSession,
  requestAppleAuthorizationCode,
  requestAppleCredential,
  usePendingSession,
  useSession,
} from '@/shared/infrastructure'
import { useHardwareBack } from '@/shared/navigation'
import {
  exchangeAppleCredential,
  exchangeOAuthCode,
  fetchAuthProvider,
  readConsents,
  requestAccountDeletion,
  revokeRefreshToken,
  startOAuth,
  verifyPhoneCode,
} from './api/fetchers'
import { useFetchConsents, useSaveReconsent, useSaveTerms, useSendPhoneCode } from './api/hooks'
import { ROUTES } from '@/shared/navigation/routes'
import { AUTH_REDIRECT_URI, CLOSE, DEV_USER, PHONE_ROUTE, RECONSENT_TERMS_ROUTE, SECOND_MS, SIGN_IN_ROUTE, SIGNUP_TERMS_ROUTE, TRY_AGAIN, VERIFY_PHONE_ROUTE } from './constants'
import { usePhoneAuth, useTermsConsent } from './stores'
import type { LoginProvider, OAuthProvider, OtpError, PhoneVerifyBody, SessionChangeListener, SignInOutcome, TermKey, TermsViewRoute } from './types'
import {
  cooldownEnd,
  formatNational,
  isOtpComplete,
  loginFailureCopy,
  mapPhoneAuthError,
  nextPhoneDigits,
  oauthCode,
  otpErrorAfterInput,
  phoneFailureLine,
  remainingSeconds,
  showAppleButton,
  toE164,
} from './utils/auth-flow'

const admit = async (session: Session, consent: Consent | null): Promise<SignInOutcome> => {
  if (consent && needsTerms(consent)) {
    usePendingSession.getState().hold(session)
    return { kind: 'terms' }
  }
  await useSession.getState().set(session)
  return { kind: 'session' }
}

const signIn = async (provider: OAuthProvider): Promise<SignInOutcome> => {
  const { verifier, challenge } = await createPkce()
  const { authorizationUrl } = await startOAuth(provider, challenge)
  const result = await openAuthSession(authorizationUrl, AUTH_REDIRECT_URI)
  if (result.type !== 'success') return { kind: 'cancelled' }
  const code = oauthCode(result.url)
  if (!code) return { kind: 'failed' }
  const session = await exchangeOAuthCode(code, verifier)
  return admit(session, await readConsents(session.accessToken))
}

const signInWithApple = async (): Promise<SignInOutcome> => {
  const result = await requestAppleCredential()
  if (result.kind !== 'credential') return result
  const session = await exchangeAppleCredential(result.credential)
  return admit(session, await readConsents(session.accessToken))
}

const signInWithPhone = async (body: PhoneVerifyBody): Promise<SignInOutcome> => {
  const session = await verifyPhoneCode(body)
  const outcome = await admit(session, await readConsents(session.accessToken).catch(() => null))
  if (outcome.kind === 'session') usePhoneAuth.getState().clear()
  return outcome
}

const signInWithDevToken = (accessToken: string) =>
  useSession.getState().set({ accessToken, refreshToken: '', expiresIn: 0, user: { ...DEV_USER } })

const signInFlows = { signIn, signInWithApple, signInWithPhone, signInWithDevToken }

const discardPendingSession = () => {
  usePendingSession.getState().clear()
  usePhoneAuth.getState().clear()
}

const openPendingSession = async (session: Session) => {
  await useSession.getState().set(session)
  discardPendingSession()
}

const signOut = async () => {
  const { session, set } = useSession.getState()
  if (session?.refreshToken) await revokeRefreshToken(session.refreshToken).catch(() => undefined)
  await set(null)
}

const deleteAccount = async () => {
  const appleCode = (await fetchAuthProvider()) === 'apple' ? await requestAppleAuthorizationCode() : undefined
  await requestAccountDeletion(appleCode)
  await useSession.getState().set(null)
}

export const useSignInFlows = () => signInFlows

export const useSignOut = () => signOut

export const useDeleteAccount = () => deleteAccount

export const useCountdown = (endsAt: number | null) => {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    if (endsAt == null) return
    const id = setInterval(() => {
      const t = Date.now()
      setNow(t)
      if (t >= endsAt) clearInterval(id)
    }, SECOND_MS)
    return () => clearInterval(id)
  }, [endsAt])
  if (endsAt == null) return 0
  return remainingSeconds(endsAt, now)
}

export const useAppleSignIn = () => {
  const [available, setAvailable] = useState(false)
  useEffect(() => {
    let live = true
    void isAppleSignInAvailable().then(
      (ok) => {
        if (live) setAvailable(ok)
      },
      () => undefined,
    )
    return () => {
      live = false
    }
  }, [])
  return showAppleButton(Platform.OS, available)
}

export const useSessionReady = () => useSession((s) => s.ready)

export const useSessionBootstrap = () => {
  useEffect(() => void useSession.getState().load(), [])
  return useSessionReady()
}

export const useSignedIn = () => useSession((s) => s.session != null)

export const useSessionUserId = () => useSession((s) => s.session?.user.id ?? null)

export const useSessionUser = () => useSession((s) => s.session?.user)

export const useAccessToken = () => useSession((s) => s.session?.accessToken ?? null)

const readSessionUserId = () => useSession.getState().session?.user.id ?? null

export const useReadSessionUserId = () => readSessionUserId

export const useOnSessionChange = (listener: SessionChangeListener) => {
  const latest = useRef(listener)
  useEffect(() => {
    latest.current = listener
  })
  useEffect(
    () =>
      useSession.subscribe((next, prev) => {
        const userId = next.session?.user.id ?? null
        const prevUserId = prev.session?.user.id ?? null
        if (userId !== prevUserId) latest.current(userId, prevUserId)
      }),
    [],
  )
}

export const useColdStartTermsCheck = () => {
  const fetchConsents = useFetchConsents()
  const userId = useSessionUserId()
  useEffect(() => {
    if (!userId) return
    let live = true
    fetchConsents().then(
      (consent) => {
        if (live && needsTerms(consent)) router.replace(RECONSENT_TERMS_ROUTE)
      },
      () => undefined,
    )
    return () => {
      live = false
    }
  }, [fetchConsents, userId])
}

const failAlert = (provider: LoginProvider) => {
  const { title, body } = loginFailureCopy(provider)
  Alert.alert(title, body, [{ text: CLOSE, style: 'cancel' }])
}

export const useProviderSignIn = () => {
  const [busy, setBusy] = useState(false)
  const run = (provider: LoginProvider) => {
    setBusy(true)
    const attempt = provider === 'apple' ? signInWithApple() : signIn(provider)
    attempt
      .then((outcome) => {
        if (outcome.kind === 'failed') failAlert(provider)
        if (outcome.kind === 'terms') router.push(SIGNUP_TERMS_ROUTE)
      })
      .catch(() => failAlert(provider))
      .finally(() => setBusy(false))
  }
  const startPhone = () => {
    usePhoneAuth.getState().beginPhone()
    usePendingSession.getState().clear()
    router.push(PHONE_ROUTE)
  }
  const devToken = __DEV__ ? DEV_AUTH_TOKEN : undefined
  const devSignIn = devToken ? () => void signInWithDevToken(devToken).catch(() => undefined) : null
  return { busy, run, startPhone, devSignIn }
}

export const usePhoneEntry = () => {
  const digits = usePhoneAuth((state) => state.digits)
  const setDigits = usePhoneAuth((state) => state.setDigits)
  const setCooldown = usePhoneAuth((state) => state.setCooldown)
  const sendCode = useSendPhoneCode()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const e164 = toE164(digits)

  const send = () => {
    if (!e164) return
    setBusy(true)
    setError(null)
    sendCode
      .mutateAsync(e164)
      .then((sent) => {
        setCooldown(cooldownEnd(Date.now(), sent.cooldownSeconds))
        router.push(VERIFY_PHONE_ROUTE)
      })
      .catch((caught: unknown) => {
        const mapped = mapPhoneAuthError(caught)
        if (mapped.kind === 'cooldown') {
          setCooldown(cooldownEnd(Date.now(), mapped.retryAfterSec))
          router.push(VERIFY_PHONE_ROUTE)
          return
        }
        setError(phoneFailureLine(mapped))
      })
      .finally(() => setBusy(false))
  }

  const onChange = (typed: string) => setDigits(nextPhoneDigits(digits, typed))

  return { display: formatNational(digits), onChange, canSend: !!e164 && !busy, error, send }
}

export const useOtpVerification = () => {
  const digits = usePhoneAuth((state) => state.digits)
  const cooldownEndsAt = usePhoneAuth((state) => state.cooldownEndsAt)
  const setCooldown = usePhoneAuth((state) => state.setCooldown)
  const sendCode = useSendPhoneCode()
  const remaining = useCountdown(cooldownEndsAt)
  const [code, setCode] = useState('')
  const [busy, setBusy] = useState(false)
  const [blocked, setBlocked] = useState(false)
  const [otpError, setOtpError] = useState<OtpError | null>(null)
  const [error, setError] = useState<string | null>(null)
  const e164 = toE164(digits)
  const sent = cooldownEndsAt !== null
  const ready = !!e164 && sent

  useEffect(() => {
    if (!ready) router.replace(PHONE_ROUTE)
  }, [ready])

  const resend = () => {
    if (!e164) return
    setBusy(true)
    setError(null)
    const before = otpError
    setOtpError(null)
    sendCode
      .mutateAsync(e164)
      .then((result) => {
        setCooldown(cooldownEnd(Date.now(), result.cooldownSeconds))
        setBlocked(false)
        setCode('')
      })
      .catch((caught: unknown) => {
        setOtpError(before)
        const mapped = mapPhoneAuthError(caught)
        if (mapped.kind === 'cooldown') {
          setCooldown(cooldownEnd(Date.now(), mapped.retryAfterSec))
          return
        }
        setError(phoneFailureLine(mapped))
      })
      .finally(() => setBusy(false))
  }

  const confirm = () => {
    if (!e164 || !isOtpComplete(code)) return
    setBusy(true)
    setError(null)
    setOtpError(null)
    signInWithPhone({ phone: e164, code })
      .then((outcome) => {
        if (outcome.kind === 'terms') router.push(SIGNUP_TERMS_ROUTE)
      })
      .catch((caught: unknown) => {
        const mapped = mapPhoneAuthError(caught)
        if (mapped.kind === 'too-many') {
          setBlocked(true)
          return
        }
        if (mapped.kind === 'invalid' || mapped.kind === 'expired') setOtpError(mapped.kind)
        else if (mapped.kind === 'cooldown') setCooldown(cooldownEnd(Date.now(), mapped.retryAfterSec))
        else setError(phoneFailureLine(mapped))
      })
      .finally(() => setBusy(false))
  }

  const onCode = (next: string) => {
    setOtpError((e) => otpErrorAfterInput(e, code, next))
    setCode(next)
  }

  return { ready, display: formatNational(digits), remaining, code, onCode, busy, blocked, otpError, error, resend, confirm, canConfirm: !busy && isOtpComplete(code) }
}

const useMarketingToast = () => (marketing: boolean, marketingAt: string | null) => {
  if (marketing) showToast({ message: marketingResult(true, marketingAt, new Date()) })
}

export const useSignupTerms = () => {
  const held = usePendingSession((state) => state.session)
  const save = useSaveTerms()
  const toast = useMarketingToast()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const left = useRef(false)
  const focused = useIsFocused()

  useEffect(() => {
    if (!held) router.replace(SIGN_IN_ROUTE)
  }, [held])

  useEffect(() => {
    left.current = false
    return () => {
      left.current = true
      useTermsConsent.getState().reset()
      if (usePendingSession.getState().session) discardPendingSession()
    }
  }, [])

  const leave = () => {
    left.current = true
    router.dismissTo(SIGN_IN_ROUTE)
  }

  useHardwareBack(focused ? leave : null)

  const submit = (marketing: boolean) => {
    if (!held) return
    setBusy(true)
    setError(null)
    save
      .mutateAsync({ accessToken: held.accessToken, marketing })
      .then(async (consent) => {
        if (left.current) return
        toast(marketing, consent.terms?.marketingAt ?? null)
        await openPendingSession(held)
      })
      .catch(() => setError(TRY_AGAIN))
      .finally(() => setBusy(false))
  }

  return { busy, error, submit, leave }
}

export const useReconsentTerms = () => {
  const signedIn = useSignedIn()
  const save = useSaveReconsent()
  const toast = useMarketingToast()
  const [error, setError] = useState<string | null>(null)
  const focused = useIsFocused()

  useEffect(() => {
    if (!signedIn) router.replace(ROUTES.home)
  }, [signedIn])

  useEffect(() => () => useTermsConsent.getState().reset(), [])

  useHardwareBack(focused ? () => undefined : null)

  const submit = (marketing: boolean) => {
    if (!signedIn) return
    setError(null)
    save.mutate(marketing, {
      onSuccess: (consent) => {
        toast(marketing, consent.terms?.marketingAt ?? null)
        router.replace(ROUTES.home)
      },
      onError: () => setError(TRY_AGAIN),
    })
  }

  return { busy: save.isPending, error, submit }
}

export const useOpenTerm = (route: TermsViewRoute) => {
  const opening = useRef(false)
  useFocusEffect(
    useCallback(() => {
      opening.current = false
    }, []),
  )
  return (term: string) => {
    if (opening.current) return
    opening.current = true
    router.push({ pathname: route, params: { term } })
  }
}

export const useAgreeTerm = (term: TermKey) => {
  const agree = useTermsConsent((state) => state.agree)
  return () => {
    agree(term)
    router.back()
  }
}
