import { router } from 'expo-router'
import { useEffect, useRef, useState } from 'react'
import { AppState } from 'react-native'
import { useSessionUserId } from '@/features/auth'
import { onBotSend } from '@/features/chat'
import {
  openSystemSettings,
  pushPlatform,
  readLastPushOpen,
  readNotificationPermission,
  readPushToken,
  requestNotificationPermission,
  subscribePushOpens,
  writeSecureNow,
} from '@/shared/infrastructure'
import type { AppNotification } from '@push/api-client'
import { useNotice, useNotifications, useReadNotifications, useRegisterPushDevice, useRemovePushDevice } from './api/hooks'
import { NOTICE_DISMISSED_KEY, NOTICE_LEGAL_ROUTE, NOTIFICATION_CHANNEL_NAME } from './constants'
import { useNoticeDismissStore, usePushOpenStore } from './stores'
import type { PushDevicePorts, PushPermission, PushPlatform, TokenClaim } from './types'
import { hasUnread, notificationHref, notificationHrefFromPush, notificationRows, permissionSnapshotOf, pushPermissionOf, showNotificationSettings, visibleNotice } from './utils'

const createPushDevice = (ports: PushDevicePorts) => {
  let userId: string | null = null
  let registeredToken: string | null = null
  let asked = false
  let generation = 0
  let claim: TokenClaim | null = null
  let orphan: string | null = null
  let removing: Promise<unknown> = Promise.resolve()
  let sending: Promise<unknown> = Promise.resolve()

  const remove = (token: string) => {
    const job = ports.remove(token)
    removing = Promise.all([removing, job.catch(() => undefined)])
    return job
  }

  const send = async (gen: number, token: string, platform: PushPlatform) => {
    await removing
    if (gen !== generation || !userId) return
    await ports.register(token, platform)
    if (orphan === token) orphan = null
    if (gen !== generation || !userId) {
      if (claim?.gen === generation && claim.token === token) return
      try {
        await remove(token)
      } catch {
        orphan = token
      }
      return
    }
    registeredToken = token
  }

  const register = async (gen: number) => {
    if (registeredToken || !userId) return
    const platform = ports.platform()
    if (!platform) return
    const token = await ports.token()
    if (gen !== generation || !userId || !token) return
    claim = { gen, token }
    const job = sending.then(() => send(gen, token, platform))
    sending = job.catch(() => undefined)
    await job
  }

  let inflight = 0
  const track = async (job: Promise<void>) => {
    inflight += 1
    try {
      await job
    } finally {
      inflight -= 1
    }
  }

  const start = async (id: string) => {
    const leftover = registeredToken ?? orphan
    if (userId !== id) asked = false
    userId = id
    registeredToken = null
    orphan = null
    const gen = ++generation
    if (leftover) {
      await remove(leftover).catch(() => undefined)
      if (gen !== generation) return
    }
    const permission = await ports.permission()
    if (gen !== generation || userId !== id) return
    if (permission !== 'granted') return
    await register(gen)
  }

  return {
    signIn: async (id: string) => {
      if (userId === id && (registeredToken || inflight)) return
      await track(start(id))
    },
    signOut: async () => {
      generation += 1
      userId = null
      asked = false
      const token = registeredToken ?? orphan
      if (!token) return
      try {
        await remove(token)
        if (registeredToken === token) registeredToken = null
        if (orphan === token) orphan = null
      } catch {
        return
      }
    },
    botJob: async () => {
      if (!userId || asked || registeredToken) return
      asked = true
      const gen = generation
      const id = userId
      await track((async () => {
        let permission: PushPermission
        try {
          permission = await ports.request()
        } catch {
          return
        }
        if (gen !== generation || userId !== id) return
        if (permission !== 'granted') return
        await register(gen)
      })())
    },
  }
}

export const useNotificationSettingsVisible = () => {
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    let live = true
    const load = () => {
      readNotificationPermission()
        .then((settings) => {
          if (live) setVisible(showNotificationSettings(permissionSnapshotOf(settings)))
        })
        .catch(() => {
          if (live) setVisible(false)
        })
    }
    load()
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') load()
    })
    return () => {
      live = false
      sub.remove()
    }
  }, [])
  return visible
}

export const usePushDeviceController = (ports: PushDevicePorts) => useState(() => createPushDevice(ports))[0]

export const useOpenNotificationSettings = () => () => {
  void openSystemSettings()
}

const settle = (job: Promise<void>) => {
  void job.catch(() => undefined)
}

export const usePushRegistration = () => {
  const register = useRegisterPushDevice().mutateAsync
  const remove = useRemovePushDevice().mutateAsync
  const device = usePushDeviceController({
    permission: async () => pushPermissionOf(permissionSnapshotOf(await readNotificationPermission())),
    request: async () => pushPermissionOf(permissionSnapshotOf(await requestNotificationPermission(NOTIFICATION_CHANNEL_NAME))),
    token: () => readPushToken(NOTIFICATION_CHANNEL_NAME),
    platform: pushPlatform,
    register: (token, platform) => register({ token, platform }),
    remove,
  })
  const userId = useSessionUserId()
  const activeUser = useRef<string | null>(null)
  useEffect(() => {
    const prev = activeUser.current
    activeUser.current = userId
    if (userId === prev) return
    if (userId) settle(device.signIn(userId))
    else settle(device.signOut())
  }, [device, userId])
  useEffect(() => {
    const appState = AppState.addEventListener('change', (state) => {
      if (state !== 'active') return
      const active = activeUser.current
      if (active) settle(device.signIn(active))
    })
    const offBotSend = onBotSend(() => settle(device.botJob()))
    return () => {
      appState.remove()
      offBotSend()
    }
  }, [device])
}

const openPush = (id: string | null, data: unknown) => {
  if (id && usePushOpenStore.getState().handledId === id) return
  if (id) usePushOpenStore.setState({ handledId: id })
  const href = notificationHrefFromPush(data)
  if (href) router.push(href)
}

export const usePushOpenRoute = () => {
  useEffect(() => {
    const off = subscribePushOpens((open) => openPush(open.id, open.data))
    const cold = readLastPushOpen()
    if (cold) openPush(cold.id, cold.data)
    return off
  }, [])
}

export const usePushDevice = () => {
  usePushRegistration()
  usePushOpenRoute()
}

export const useOpenNotification = () => {
  const read = useReadNotifications()
  return (n: AppNotification) => {
    if (!n.readAt) read.mutate([n.id])
    const href = notificationHref(n)
    if (href) router.push(href)
  }
}

export const useNotificationList = () => {
  const q = useNotifications()
  const items = q.data?.data ?? []
  return { q, rows: notificationRows(items, new Date()), readAllOff: !q.isPending && !hasUnread(items) }
}

export const useNoticeBanner = () => {
  const { data } = useNotice()
  const dismissed = useNoticeDismissStore((s) => s.dismissed)
  const notice = visibleNotice(data, dismissed)
  const close = () => {
    if (!notice) return
    useNoticeDismissStore.setState({ dismissed: notice.key })
    try {
      writeSecureNow(NOTICE_DISMISSED_KEY, notice.key)
    } catch {
      return
    }
  }
  return { notice, open: () => router.push(NOTICE_LEGAL_ROUTE), close }
}
