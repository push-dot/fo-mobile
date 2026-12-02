import { ScrollView, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import { Button } from '@/shared/components'
import { ORGANIZE_LABEL, UPGRADE_LABEL } from '../../constants'
import type { LimitViewProps } from '../../types'
import LimitBody from './limit-body'

const LimitView = ({ limit, onUpgrade, onOrganize }: LimitViewProps) => {
  const insets = useSafeAreaInsets()
  return (
    <>
      <ScrollView style={styles.flex} contentContainerStyle={styles.limitContent}>
        <LimitBody limit={limit} />
      </ScrollView>
      <View style={styles.limitActions(insets.bottom)}>
        <Button label={UPGRADE_LABEL} onPress={onUpgrade} />
        <Button label={ORGANIZE_LABEL} variant="secondary" onPress={onOrganize} />
      </View>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  flex: { flex: 1 },
  limitContent: { paddingTop: theme.spacing[1], paddingHorizontal: theme.spacing[4], paddingBottom: theme.spacing[6] },
  limitActions: (insetBottom: number) => ({ gap: theme.spacing[2], paddingTop: theme.spacing[3], paddingHorizontal: theme.spacing[4], paddingBottom: insetBottom + theme.spacing[2] }),
}))

export default LimitView
