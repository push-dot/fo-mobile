import { router } from 'expo-router'
import { useState } from 'react'
import { Platform, View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { type BotId } from '@/features/bots'
import { useSearchQuery } from '@/features/search'
import { GlassButton, Text, ToastHost, XlBoardChrome } from '@/shared/components'
import { materialDetailPath } from '@/shared/navigation/routes'
import { useMaterials } from '../api/hooks'
import { ADD_MATERIAL_LABEL, CLOSE_LABEL, MATERIALS_TITLE, MATERIALS_MODAL_LAYOUT, ACTION_ICON } from '../constants'
import { useConfirmDeleteMaterial, useMaterialAdd, useSearchRoom, useSendMaterial } from '../hooks'
import type { ListRowItem, Material, MaterialTab, MaterialsModalProps } from '../types'
import { listView, sendContextOf } from '../utils/material-view'
import MaterialItem from './material-item'
import MaterialsBody from './materials-body'
import MaterialsSearch from './materials-search'
import MaterialsTabs from './materials-tabs'
import SectionTitle from './section-title'

const MaterialsModal = ({ forBot }: MaterialsModalProps) => {
  const [tab, setTab] = useState<MaterialTab>('all')
  const { text, q, setText } = useSearchQuery()
  const bot = forBot as BotId | undefined
  const list = useMaterials({ tab, q, bot })
  const view = listView(list, tab, q)
  const context = sendContextOf(forBot)
  const [now] = useState(() => new Date())
  const room = useSearchRoom()
  const add = useMaterialAdd()
  const { sendMaterial } = useSendMaterial()
  const confirmDelete = useConfirmDeleteMaterial(room.toast)
  const onOpen = (m: Material) => router.push(materialDetailPath(m.kind, m.id, bot))
  const onSend = (m: Material) => sendMaterial(context, m)
  const renderItem = ({ item }: ListRowItem) =>
    item.type === 'section' ? <SectionTitle section={item.section} count={item.count} /> : <MaterialItem material={item.material} now={now} onOpen={onOpen} onSend={onSend} onDelete={confirmDelete} />

  return (
    <XlBoardChrome>
      <View style={styles.screen}>
        <View style={styles.header}>
          <GlassButton circle iconSize={MATERIALS_MODAL_LAYOUT.glassButtonIconSize} actions={[{ icon: ACTION_ICON.close, label: CLOSE_LABEL, onPress: () => router.back() }]} />
          <Text v="h3" accessibilityRole="header" style={styles.title}>
            {MATERIALS_TITLE}
          </Text>
          <GlassButton circle actions={[{ icon: ACTION_ICON.add, label: ADD_MATERIAL_LABEL, menu: add.menu }]} />
        </View>
        <View style={styles.tabs}>
          <MaterialsTabs value={tab} onChange={setTab} />
        </View>
        <View style={styles.flex}>
          <MaterialsBody view={view} q={q} bottom={room.list} renderItem={renderItem} onRetry={list.refetch} onAdd={add.run} onEndReached={list.loadMore} />
        </View>
        <MaterialsSearch value={text} onChange={setText} />
        {Platform.OS === 'ios' ? <ToastHost /> : null}
      </View>
    </XlBoardChrome>
  )
}

const styles = StyleSheet.create((theme) => ({
  screen: { flex: 1, backgroundColor: theme.colors.bg },
  header: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing[2], paddingTop: MATERIALS_MODAL_LAYOUT.headerPaddingTop, paddingHorizontal: theme.spacing[4], paddingBottom: theme.spacing[1] },
  title: { flex: 1, textAlign: 'center' },
  tabs: { paddingTop: MATERIALS_MODAL_LAYOUT.tabsPaddingTop, paddingHorizontal: theme.spacing[4], paddingBottom: theme.spacing[1] },
  flex: { flex: 1 },
}))

export default MaterialsModal
