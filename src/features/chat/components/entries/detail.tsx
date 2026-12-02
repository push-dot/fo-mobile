import { useState } from 'react'
import { Pressable } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { DETAIL_LAYOUT } from '../../constants'
import type { DetailProps } from '../../types'

const Detail = ({ text }: DetailProps) => {
  const [open, setOpen] = useState(false)
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ expanded: open }} onPress={() => setOpen((v) => !v)}>
      <Text v="c1" color="t3" numberOfLines={open ? undefined : 1} style={styles.text}>
        {text}
      </Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  text: { fontSize: DETAIL_LAYOUT.textFontSize, lineHeight: DETAIL_LAYOUT.textLineHeight },
})

export default Detail
