import { Image } from 'react-native'
import { copyText } from '@/shared/infrastructure'
import appIcon from '@assets/icon.png'
import splashIcon from '@assets/splash-icon.png'
import { MOCK_FILES } from '../constants'
import { failMockUploads, holdMockUpload, stubPickDocument, stubPickImage } from '../toggles'
import type { MockFlag } from '../types'

const photo = (module: number, fileName: string) => {
  const source = Image.resolveAssetSource(module)
  if (!source) throw new Error(`mock photo ${fileName} did not resolve`)
  return { uri: source.uri, fileName, mimeType: 'image/png', fileSize: MOCK_FILES.photo.fileSize, width: source.width ?? MOCK_FILES.photo.fallbackSide, height: source.height ?? MOCK_FILES.photo.fallbackSide }
}

const { huge: HUGE_FILE, career: CAREER_FILE, resume: RESUME_FILE } = MOCK_FILES

export const FILE_FLAGS: readonly MockFlag[] = [
  ['clipboard-link', () => void copyText('https://careers.moapay.kr/jobs/1182')],
  ['two-photos', () => stubPickImage([photo(appIcon, 'photo-1.png'), photo(splashIcon, 'photo-2.png')])],
  ['pick-file', () => stubPickDocument([RESUME_FILE])],
  ['pick-big', () => stubPickDocument([HUGE_FILE])],
  [
    'pick-career',
    () => {
      stubPickDocument([CAREER_FILE])
      holdMockUpload(MOCK_FILES.careerHeldAt)
    },
  ],
  [
    'upload-fail',
    () => {
      stubPickDocument([RESUME_FILE])
      failMockUploads(true)
    },
  ],
]
