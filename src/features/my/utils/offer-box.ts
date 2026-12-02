import type { OfferBox } from '../types'

export const toOfferBox = (box: string | undefined): OfferBox => (box === 'sent' ? 'sent' : 'received')
