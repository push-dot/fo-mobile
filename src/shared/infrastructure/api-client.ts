import { ApiError, createApi, createBotApi, createClient, createRefresher } from '@push/api-client'
import { fetch as expoFetch } from 'expo/fetch'
import * as Crypto from 'expo-crypto'
import { A2UI_VERSION } from './a2ui-version'
import { API_BASE_URL } from './config'
import { devOverrides } from './dev-overrides'
import { isRefreshAuthFailure } from './refresh-auth-failure'
import { expiresSoon, useSession } from './session-store'

const clientFetch: typeof fetch = (input, init) => (devOverrides().fetch() ?? (expoFetch as unknown as typeof fetch))(input, init)

const clientConfig = {
  baseUrl: API_BASE_URL,
  getToken: () => useSession.getState().session?.accessToken,
  fetch: clientFetch,
  uuid: () => Crypto.randomUUID(),
  a2uiVersion: A2UI_VERSION,
}

const refreshApi = createApi(createClient(clientConfig))

export const refreshSession = createRefresher({
  refresh: (current) => {
    if (!current?.refreshToken) throw new ApiError('no refresh token', 'NO_REFRESH_TOKEN', 0)
    return refreshApi.auth.refresh(current.refreshToken)
  },
  load: () => useSession.getState().session,
  save: (session) => useSession.getState().set(session),
  clear: () => useSession.getState().set(null),
  isAuthFailure: isRefreshAuthFailure,
})

export const http = createClient({
  ...clientConfig,
  getToken: async () => {
    if (expiresSoon(useSession.getState().session)) await refreshSession()
    return useSession.getState().session?.accessToken
  },
  refresh: refreshSession,
})

export const api = createApi(http)

export const botApi = createBotApi(http)
