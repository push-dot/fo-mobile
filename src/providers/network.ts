import NetInfo, { type NetInfoState } from '@react-native-community/netinfo'
import { onlineManager } from '@tanstack/react-query'
import { useEffect } from 'react'
import { showToast } from '@/shared/stores/toast-store'
import { OFFLINE_TOAST } from './constants'

export const isOnline = (state: Pick<NetInfoState, 'isConnected'>) => state.isConnected !== false

let online = true

export const handleNetworkState = (state: Pick<NetInfoState, 'isConnected'>) => {
  const next = isOnline(state)
  onlineManager.setOnline(next)
  if (online && !next) showToast({ message: OFFLINE_TOAST, tone: 'error', alert: true })
  online = next
}

export const useNetworkStatus = () =>
  useEffect(() => {
    NetInfo.configure({ reachabilityShouldRun: () => false })
    return NetInfo.addEventListener(handleNetworkState)
  }, [])
