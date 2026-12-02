import { router, type Href } from 'expo-router'
import { Fragment, useContext } from 'react'
import { Text } from '@/shared/components'
import { keepPartsWhole } from '@/shared/utils'
import { RICH_PART } from '../../constants'
import { hitCount } from '../../utils/find'
import { isCurrentHit, richLink, shownOf } from '../../utils/rich-text'
import FindText from '../header/find-text'
import Marked from '../header/marked'
import { FindHighlight } from '../../hooks'
import type { RichProps } from '../../types'

const Rich = ({ text, markId, hitsBefore, ...rest }: RichProps) => {
  const { query, currentId, currentHit } = useContext(FindHighlight)
  const tokens = text.split(RICH_PART)
  const shown = shownOf(tokens)
  const current = isCurrentHit(markId, hitsBefore, { id: currentId, hit: currentHit }, hitCount(shown.join(''), query))
  const parts = keepPartsWhole(shown)
  const show = (part: string) => (markId ? <Marked text={part} itemId={markId} current={current} /> : part)
  const body = (
    <>
      {tokens.map((token, index) => {
        const part = parts[index]!
        if (!(index % 2)) return <Fragment key={index}>{show(part)}</Fragment>
        const link = richLink(token)
        if (link)
          return (
            <Text key={index} {...rest} color="ac" weight="600" accessibilityRole="link" onPress={() => router.push(link.route as Href)}>
              {show(part)}
            </Text>
          )
        return (
          <Text key={index} {...rest} weight="700">
            {show(part)}
          </Text>
        )
      })}
    </>
  )
  const label = shown.join('')
  return markId ? (
    <FindText itemId={markId} current={current} accessibilityLabel={label} {...rest}>
      {body}
    </FindText>
  ) : (
    <Text accessibilityLabel={label} {...rest}>
      {body}
    </Text>
  )
}

export default Rich
