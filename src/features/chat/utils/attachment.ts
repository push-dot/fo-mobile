import { CHAT_ATTACHMENT_NAME } from '../constants'

export const isChatAttachment = (name: string) => CHAT_ATTACHMENT_NAME.test(name)
