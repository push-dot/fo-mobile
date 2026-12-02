import type { ReactNode } from 'react'
import type { ErrorView, ErrorEntryProps } from '../../types'
import { errorView } from '../../utils/entries'
import ErrorLine from './error-line'
import Notice from './notice'
import PlanRequired from './plan-required'
import ReadOff from './read-off'

const VIEWS: Record<ErrorView, (p: ErrorEntryProps) => ReactNode> = {
  hidden: () => null,
  readOff: ({ item, onReadOff }) => (onReadOff ? <ReadOff text={item.text} onAction={onReadOff} /> : null),
  plan: ({ item }) => <PlanRequired id={item.id} />,
  notice: ({ item }) => <Notice id={item.id} notice={{ kind: 'error', code: item.code, reason: item.reason! }} />,
  line: ({ item }) => <ErrorLine id={item.id} text={item.text} />,
}

const ErrorEntry = (props: ErrorEntryProps) => VIEWS[errorView(props.item, !!props.onReadOff)](props)

export default ErrorEntry
