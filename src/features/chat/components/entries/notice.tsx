import { noticeBubble } from '../../utils/status-line'
import BotText from './bot'
import type { NoticeProps } from '../../types'

const Notice = ({ id, notice }: NoticeProps) => <BotText item={{ type: 'agentText', id, ...noticeBubble(notice) }} />

export default Notice
