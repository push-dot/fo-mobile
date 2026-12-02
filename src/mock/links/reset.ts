import { resetBots } from '../bots'
import { resetDeadlineEvents } from '../calendar-deadlines'
import { setAccount } from '../chat'
import { setBlockedByThem } from '../me'
import { setMaterials } from '../materials'
import { setRules } from '../server'
import { failMockApple, failMockUploads, holdMockFit, holdMockUpload, setMockFitSoon, setMockFitThree, setMockWebPlan } from '../toggles'
import type { MockFlag } from '../types'

const resetMocks = () => {
  failMockUploads(false)
  holdMockUpload(undefined)
  holdMockFit(false)
  setMockFitSoon(false)
  setMockFitThree(false)
  setMockWebPlan(undefined)
  failMockApple(false)
  setRules([])
  setAccount({ ultra: false, spent: false, closed: false, run: undefined, once: false })
  setBlockedByThem(false)
  resetBots()
  resetDeadlineEvents()
  setMaterials('default')
}

export const RESET_FLAGS: readonly MockFlag[] = [['reset', resetMocks]]
