import type { SearchResultRowProps } from '../types'
import PersonRow from './person-row'
import PostRow from './post-row'
import PostingRow from './posting-row'

const SearchResultRow = ({ item, q, onOpen }: SearchResultRowProps) =>
  'userId' in item ? <PersonRow p={item} q={q} onOpen={onOpen} /> : 'company' in item ? <PostingRow p={item} q={q} onOpen={onOpen} /> : <PostRow p={item} q={q} onOpen={onOpen} />

export default SearchResultRow
