import type { DataEnvelope } from '@push/api-client'
import { http, injectDevOverrides } from '@/shared/infrastructure'
import { installChatMock, mockChatTransport } from './chat-transport'
import { mockFetch } from './index'
import { listenMockLinks } from './links'
import { mockOverrides } from './toggles'

const mockResumeDraft = async (sourceId: string) => (await http.get<DataEnvelope<unknown>>(`sources/${sourceId}/profile-draft`)).data

export const installMock = () => {
  injectDevOverrides({ ...mockOverrides, fetch: () => mockFetch, chatTransport: () => mockChatTransport, warmWebView: () => false, resumeDraft: mockResumeDraft })
  installChatMock()
  listenMockLinks()
}
