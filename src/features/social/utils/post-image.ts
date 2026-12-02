import { MAX_BYTES, TYPES } from '../constants'
import type { PostImageFile, SocialImage } from '../types'

export const toSocialImage = (file: PostImageFile): SocialImage => ({
  uri: file.uri,
  name: file.fileName,
  mimeType: file.mimeType,
  size: file.fileSize,
})

export const acceptedPostImages = (images: SocialImage[]) =>
  images.filter((image) => (!image.mimeType || TYPES.includes(image.mimeType)) && (image.size ?? 0) <= MAX_BYTES)
