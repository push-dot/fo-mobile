import { Pressable, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Text } from '@/shared/components'
import { ACTION_BUTTON, FOLLOW, FOLLOWING, OFFER_SENT, PROPOSAL_TITLE, SHARE } from '../constants'
import type { ProfileDetailActionsProps } from '../types'
import ProfileAction from './profile-action'

const ProfileDetailActions = ({ ready, self, following, offer, onFollow, onShare, onPropose }: ProfileDetailActionsProps) => (
  <View style={styles.actions}>
    {self ? null : (
      <Pressable accessibilityRole="button" accessibilityState={{ selected: following, disabled: !ready }} disabled={!ready} onPress={onFollow} style={styles.follow}>
        <Text v="b2" weight="700" style={following ? styles.following : styles.followLabel}>
          {following ? FOLLOWING : FOLLOW}
        </Text>
      </Pressable>
    )}
    <ProfileAction icon="share" label={SHARE} onPress={onShare} />
    {offer === 'hidden' ? null : <ProfileAction icon="paper" label={offer === 'sent' ? OFFER_SENT : PROPOSAL_TITLE} disabled={offer === 'sent'} onPress={onPropose} />}
  </View>
)

const styles = StyleSheet.create((theme) => ({
  actions: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: theme.spacing[1] },
  follow: { height: ACTION_BUTTON.height, minWidth: ACTION_BUTTON.minWidth, paddingHorizontal: ACTION_BUTTON.paddingX, justifyContent: 'center' },
  followLabel: { color: theme.colors.t1 },
  following: { color: theme.colors.t3 },
}))

export default ProfileDetailActions
