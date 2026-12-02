import PushDocRenameSheet from './push-doc-rename-sheet'
import SourceRenameSheet from './source-rename-sheet'
import type { DocRenameSheetProps } from '../types'

const DocRenameSheet = ({ id, source }: DocRenameSheetProps) => (source ? <SourceRenameSheet id={id} /> : <PushDocRenameSheet id={id} />)

export default DocRenameSheet
