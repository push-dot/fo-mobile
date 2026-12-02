import LegalBody from './legal-body'
import LegalList from './legal-list'
import LegalTable from './legal-table'
import type { LegalBlockProps } from '../types'

const LegalBlock = ({ block }: LegalBlockProps) => {
  if (block.kind === 'paragraph') return <LegalBody>{block.text}</LegalBody>
  if (block.kind === 'list') return <LegalList block={block} />
  return <LegalTable block={block} />
}

export default LegalBlock
