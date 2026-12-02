import { Stack } from 'expo-router'
import { HIDDEN_HEADER } from '../../constants'
import { nativeBarItems } from '@/shared/components'
import type { BotChatHeaderProps } from '../../types'
import FindBar from '../header/find-bar'
import HeaderPill from '../header-pill'

const BotChatHeader = ({ id, name, kind, color, light, leading, find }: BotChatHeaderProps) =>
  find.open ? (
    <>
      {nativeBarItems ? <Stack.Screen options={HIDDEN_HEADER} /> : null}
      <FindBar query={find.query} label={find.label} onQuery={find.setQuery} onStep={find.step} onClose={find.close} />
    </>
  ) : (
    <HeaderPill botId={id} name={name} kind={kind} color={color} light={light} leading={leading} onFind={find.show} />
  )

export default BotChatHeader
