export type SocialImage = {
  uri: string
  name: string | null | undefined
  mimeType: string | null | undefined
  size: number | null | undefined
}

export type SocialAuthorView = {
  name: string
  avatarUrl: string | null
  company: boolean
  verifiedCompany: string | null
}
