import { describe, expect, it, vi } from 'vitest'
import { ME_FALLBACK_NAME } from '../constants'
import { SHARE_FILE_TEXT } from './constants'

const auth = vi.hoisted(() => [] as (string | null)[])
const urls = vi.hoisted(() => [] as string[])
vi.mock('@/shared/infrastructure', async () => {
  const { createApi, createClient } = await import('@push/api-client')
  const { mockFetch } = await import('@/mock')
  const fetch = (req: Request) => (auth.push(req.headers.get('Authorization')), urls.push(req.url), mockFetch(req))
  const http = createClient({ baseUrl: 'http://x/api/v1', getToken: () => 'token', fetch: fetch as typeof globalThis.fetch, uuid: () => 'k' })
  return { api: createApi(http), http, devOverrides: () => ({ chatTransport: () => undefined }) }
})
vi.mock('@/features/my', () => ({}))
vi.mock('@/features/sources', () => ({ sourcesApi: {} }))
vi.mock('@/features/consent', async () => import('@/features/consent/utils/consent-error'))

const { fetchDocumentPdf, fetchProfilePdf, fetchSourceBytes } = await import('../api/fetchers')
const { pdfName, shareErrorText, sharedFileKind } = await import('../utils/share')
const { MutationObserver, QueryClient } = await import('@tanstack/react-query')
const { QUERY_KEYS } = await import('@/shared/infrastructure/query-keys')
const { FILE_SHARE_FAILED, FILE_SHARE_NOT_FINALIZED } = await import('../constants')
const head = (bytes: Uint8Array) => String.fromCharCode(...bytes.slice(0, 5))

describe('result file share', () => {
  it('downloads the document export PDF with the session token', async () => {
    auth.length = 0
    const pdf = await fetchDocumentPdf('src-upload')
    expect(pdf.title).toBe(SHARE_FILE_TEXT.kimSeojunMoapay)
    expect(head(pdf.bytes)).toBe('%PDF-')
    expect(auth).toEqual(['Bearer token', 'Bearer token'])
  })

  it('downloads my profile as a PDF with the session token', async () => {
    auth.length = 0
    expect(head(await fetchProfilePdf())).toBe('%PDF-')
    expect(auth).toEqual(['Bearer token'])
  })

  it('asks for the photo on the profile PDF only when the profile has one', async () => {
    urls.length = 0
    await fetchProfilePdf()
    await fetchProfilePdf(true)
    expect(urls.map((u) => new URL(u).search)).toEqual(['', '?photo=1'])
  })

  it('downloads an upload as its stored bytes', async () => {
    expect(head(await fetchSourceBytes('s1'))).toBe('%PDF-')
  })

  it('says a document that is not finalized cannot be shared, from the server 422', async () => {
    const error = await fetchDocumentPdf('d-draft').catch((e: unknown) => e)
    expect(error).toMatchObject({ status: 422, code: 'DOCUMENT_NOT_FINALIZED' })
    expect(shareErrorText(error)).toBe(FILE_SHARE_NOT_FINALIZED)
  })

  it('fails with the retry message when the card has no document', async () => {
    for (const id of ['', 'missing']) expect(shareErrorText(await fetchDocumentPdf(id).catch((e: unknown) => e))).toBe(FILE_SHARE_FAILED)
  })

  it('names an export as the PDF it is', () => {
    expect(pdfName(SHARE_FILE_TEXT.kimSeojunMoapay)).toBe(SHARE_FILE_TEXT.kimSeojunMoapayPdf)
    expect(pdfName(SHARE_FILE_TEXT.resumePdf)).toBe(SHARE_FILE_TEXT.resumePdf)
    expect(pdfName(SHARE_FILE_TEXT.careerDocUpper)).toBe(SHARE_FILE_TEXT.careerDocPdf)
    expect(pdfName(SHARE_FILE_TEXT.resumeV12)).toBe(SHARE_FILE_TEXT.resumeV12Pdf)
  })
})

describe('double tap on share', () => {
  const sharing = (qc: InstanceType<typeof QueryClient>) => qc.isMutating({ mutationKey: QUERY_KEYS.chat.share }) > 0
  const once = (qc: InstanceType<typeof QueryClient>, job: () => Promise<unknown>) => {
    if (sharing(qc)) return Promise.resolve()
    return new MutationObserver(qc, { mutationKey: QUERY_KEYS.chat.share, mutationFn: job }).mutate()
  }

  it('runs the share once while one is in flight, and again after it settles', async () => {
    const qc = new QueryClient()
    let finish = () => {}
    const job = vi.fn(() => new Promise<void>((r) => (finish = r)))
    const first = once(qc, job)
    await once(qc, job)
    expect(job).toHaveBeenCalledTimes(1)
    finish()
    await first
    const again = once(qc, job)
    expect(sharing(qc)).toBe(true)
    await vi.waitFor(() => expect(job).toHaveBeenCalledTimes(2))
    finish()
    await again
  })

  it('frees the lock after a failed share', async () => {
    const qc = new QueryClient()
    await expect(once(qc, () => Promise.reject(new Error('x')))).rejects.toThrow('x')
    const job = vi.fn(async () => {})
    await once(qc, job)
    expect(job).toHaveBeenCalledTimes(1)
  })

  it('picks the byte source from the file it shares', () => {
    expect(sharedFileKind({ sourceId: 's1', name: 'a.pdf' })).toBe('sourceId')
    expect(sharedFileKind({ profile: true, name: ME_FALLBACK_NAME })).toBe('profile')
    expect(sharedFileKind({ documentId: 'd1' })).toBe('documentId')
  })
})
