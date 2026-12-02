import { useEffect, useId } from 'react'
import { create } from 'zustand'
import { useToastStore } from './toast-store'
import type { ToastHostsState } from './types'

export const useToastHosts = create<ToastHostsState>(() => ({ hosts: [] }))

export const activeToastHost = (s: ToastHostsState) => s.hosts.at(-1)

export const mountToastHost = (id: string) => {
  useToastHosts.setState((s) => ({ hosts: [...s.hosts, id] }))
  return () => useToastHosts.setState((s) => ({ hosts: s.hosts.filter((h) => h !== id) }))
}

export const useHostedToast = () => {
  const id = useId()
  useEffect(() => mountToastHost(id), [id])
  const active = useToastHosts(activeToastHost) === id
  const current = useToastStore((s) => s.current)
  return active ? current : null
}
