import { COPY_SUFFIX, COPY_TITLE_MAX } from '../constants'
import { clipTitle } from './doc-title'

export const copyTitle = (title: string) => `${clipTitle(title, COPY_TITLE_MAX - Array.from(COPY_SUFFIX).length)}${COPY_SUFFIX}`
