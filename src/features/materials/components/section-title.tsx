import { SECTION_LABEL } from '../constants'
import type { SectionTitleProps } from '../types'
import GroupTitle from './group-title'

const SectionTitle = ({ section, count }: SectionTitleProps) => <GroupTitle label={SECTION_LABEL[section]} count={count} />

export default SectionTitle
