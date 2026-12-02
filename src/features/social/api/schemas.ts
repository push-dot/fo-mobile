import { DEFAULT_IMAGE_TYPE, IMAGE_NAME } from '../constants'
import type { SocialImage } from '../types'

export const uploadPart = ({ uri, name, mimeType }: SocialImage) => {
  const type = mimeType ?? DEFAULT_IMAGE_TYPE
  return { uri, name: name ?? `${IMAGE_NAME}${type.split('/')[1]}`, type }
}
