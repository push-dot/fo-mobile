import { offerMessagesPath, offerPath } from '@/shared/navigation/routes'
import type { OfferBox, OfferRowRef } from '../types'
import { offerOpensThread } from './offer-status'

export {
  applicationPath,
  bookmarkedPostingPath,
  docRenamePath,
  docToProfilePath,
  editProfilePath,
  followingProfilePath,
  offerMessagesPath,
  offerPath,
  offerReplyPath,
  pushDocRenamePath,
} from '@/shared/navigation/routes'

export const offerRowPath = (o: OfferRowRef, box: OfferBox) =>
  offerOpensThread(o) ? offerMessagesPath(o.id, box) : offerPath(o.id, box)
