import type { BotContract } from '@push/api-client'
import type { ChatEvent } from '@/features/chat'
import type { BotFixture } from '../types'

export type TestRow = { id: string; title: string }

export type TestListed = { data: TestRow[]; page: { total?: number } }

export type TestBotCase = [name: string, fixture: BotFixture, activity: BotContract.BotActivity | null, unread: boolean]

export type TestMaterialsPage = { counts: { doc: number; bookmark: number; link: number }; sections: { section: string; items: { title: string }[] }[] }

export type TestLocation = { location: string; count: number }

export type TestPostingsPage = { data: { id: string; deadline: string | null }[] }

export type TestOfferRow = { sender: { id: string }; recipient: { id: string } }

export type Surface = Extract<ChatEvent, { type: 'surface' }>
