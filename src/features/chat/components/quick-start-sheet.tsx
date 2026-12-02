import type { QuickStartSheetProps } from '../types'
import QuickStartBody from './quick-start/quick-start-body'

const QuickStartSheet = ({ qs, onClose, all }: QuickStartSheetProps) =>
  qs ? <QuickStartBody key={qs.key} qs={qs} onClose={onClose} all={all} /> : null

export default QuickStartSheet
