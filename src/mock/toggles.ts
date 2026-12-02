import type { DocumentPickerAsset } from 'expo-document-picker'
import type { ImagePickerAsset } from 'expo-image-picker'
import type { DevOverrides } from '@/shared/infrastructure'
import { HOLD_FIT_SCRIPT, SOON_FIT_SCRIPT } from './detail-scripts'
import type { MockWebPlan as WebPlan } from './types'

const state = {
  uploadFails: false,
  uploadHeldAt: undefined as number | undefined,
  fitHeld: false,
  fitSoon: false,
  fitThree: false,
  webPlan: undefined as WebPlan | undefined,
  appleFails: false,
  document: null as DocumentPickerAsset[] | null,
  image: null as ImagePickerAsset[] | null,
}

export const stubPickDocument = (assets: DocumentPickerAsset[]) => {
  state.document = assets
}

export const stubPickImage = (assets: ImagePickerAsset[]) => {
  state.image = assets
}

export const failMockUploads = (on: boolean) => {
  state.uploadFails = on
}

export const holdMockUpload = (fraction: number | undefined) => {
  state.uploadHeldAt = fraction
}

export const holdMockFit = (on: boolean) => {
  state.fitHeld = on
}

export const setMockFitSoon = (on: boolean) => {
  state.fitSoon = on
}

export const setMockFitThree = (on: boolean) => {
  state.fitThree = on
}

export const setMockWebPlan = (plan: WebPlan | undefined) => {
  state.webPlan = plan
}

export const failMockApple = (on: boolean) => {
  state.appleFails = on
}

const take = <K extends 'document' | 'image'>(key: K) => {
  const assets = state[key]
  state[key] = null
  return assets
}

export const mockOverrides = {
  appleSignInFails: () => state.appleFails,
  uploadFails: () => state.uploadFails,
  uploadHeldAt: () => state.uploadHeldAt,
  takeDocument: () => take('document'),
  takeImage: () => take('image'),
  webEnv: () => ({ plan: state.webPlan, fitParts: state.fitThree ? 3 : undefined }),
  webScript: () => `${state.fitHeld ? HOLD_FIT_SCRIPT : ''}${state.fitSoon ? SOON_FIT_SCRIPT : ''}`,
} satisfies Partial<DevOverrides>
