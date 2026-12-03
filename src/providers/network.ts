import NetInfo, { type NetInfoState } from '@react-native-community/netinfo'
import { onlineManager } from '@tanstack/react-query'
import { useEffect } from 'react'
import { showToast } from '@/shared/stores/toast-store'
import { OFFLINE_TOAST } from './constants'

export const isOnline = (state: Pick<NetInfoState, 'isConnected' | 'isInternetReachable'>) => state.isConnected !== false && state.isInternetReachable !== false

export const useNetworkStatus = () =>
  useEffect(() => {
    let online = true
    return NetInfo.addEventListener((state) => {
      const next = isOnline(state)
      onlineManager.setOnline(next)
      if (online && !next) showToast({ message: OFFLINE_TOAST, tone: 'error', alert: true })
      online = next
    })
  }, [])
