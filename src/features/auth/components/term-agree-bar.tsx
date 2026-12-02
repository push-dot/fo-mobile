import { StyleSheet } from 'react-native-unistyles'
import { Button, CtaBar } from '@/shared/components'
import { TERMS_AGREE } from '../constants'
import { useAgreeTerm } from '../hooks'
import type { TermAgreeBarProps } from '../types'

const TermAgreeBar = ({ term }: TermAgreeBarProps) => {
  const agree = useAgreeTerm(term)
  return (
    <CtaBar>
      <Button label={TERMS_AGREE} onPress={agree} style={styles.flex} />
    </CtaBar>
  )
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
})

export default TermAgreeBar
