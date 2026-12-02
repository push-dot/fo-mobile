import Notice from './notice'
import type { ErrorLineProps } from '../../types'

const ErrorLine = ({ id, text }: ErrorLineProps) => <Notice id={id} notice={{ kind: 'failed', text }} />

export default ErrorLine
