import { router } from 'expo-router'
import { useRef, type ComponentRef } from 'react'
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, TextInput, useWindowDimensions, View } from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { StyleSheet } from 'react-native-unistyles'
import {
  BODY_LABEL,
  BODY_MAX,
  BODY_PLACEHOLDER,
  CLOSE_LABEL,
  COMPOSE_BODY_HEIGHT,
  COMPOSE_TEXT,
  COMPOSE_TITLE,
  ComposeAuthor,
  ComposeCategoryField,
  ComposeImageStrip,
  PUBLISH_LABEL,
  TITLE_HINT,
  TITLE_LABEL,
  TITLE_MAX,
  TITLE_PLACEHOLDER,
  useComposeAuthor,
  useComposePost,
} from '@/features/social'
import { Button, GlassButton, Text } from '@/shared/components'
import { inputReset, iosLineBox } from '@/shared/components/text-field-metrics'
import { fontFor, useColors } from '@/theme'
import { COMPOSE_SCREEN_LAYOUT, ACTION_ICON } from './constants'

const ComposeScreen = () => {
  const c = useColors()
  const insets = useSafeAreaInsets()
  const { fontScale } = useWindowDimensions()
  const titleRef = useRef<ComponentRef<typeof TextInput>>(null)
  const bodyRef = useRef<ComponentRef<typeof TextInput>>(null)
  const post = useComposePost()
  const author = useComposeAuthor()

  return (
    <KeyboardAvoidingView style={styles.root} behavior="padding">
      <View style={styles.header(insets.top)}>
        <GlassButton actions={[{ icon: ACTION_ICON.close, label: CLOSE_LABEL, onPress: () => router.back() }]} />
        <Text v="h3" accessibilityRole="header" style={styles.title}>
          {COMPOSE_TITLE}
        </Text>
        <Button label={PUBLISH_LABEL} size="pill" style={styles.submit} disabled={!post.ready} onPress={post.submit} />
      </View>
      <ScrollView contentContainerStyle={styles.content(insets.bottom)} keyboardShouldPersistTaps="handled">
        {author ? <ComposeAuthor author={author} /> : null}
        <ComposeCategoryField category={post.category} onPick={post.setCategory} />
        <View style={styles.field}>
          <Pressable accessible={false} onPress={() => titleRef.current?.focus()} style={styles.titleLabel}>
            <Text v="c1" weight="700" color="t2">
              {TITLE_LABEL}
            </Text>
            <Text v="c2" color="t3">
              {TITLE_HINT}
            </Text>
          </Pressable>
          <TextInput
            ref={titleRef}
            testID="compose-title"
            value={post.title}
            onChangeText={post.setTitle}
            maxLength={TITLE_MAX}
            accessibilityLabel={TITLE_LABEL}
            placeholder={TITLE_PLACEHOLDER}
            placeholderTextColor={c.t4}
            style={styles.titleInput}
          />
        </View>
        <View style={styles.field}>
          <Pressable accessible={false} onPress={() => bodyRef.current?.focus()} style={styles.bodyLabel}>
            <Text v="c1" weight="700" color="t2">
              {BODY_LABEL}
            </Text>
          </Pressable>
          <TextInput
            ref={bodyRef}
            testID="compose-body"
            value={post.body}
            onChangeText={post.setBody}
            maxLength={BODY_MAX}
            multiline
            accessibilityLabel={BODY_LABEL}
            placeholder={BODY_PLACEHOLDER}
            placeholderTextColor={c.t4}
            style={styles.bodyInput(fontScale)}
          />
        </View>
        <ComposeImageStrip images={post.images} canAdd={post.canAddImage} onAdd={post.pick} onRemove={post.removeImage} />
      </ScrollView>
    </KeyboardAvoidingView>
  )
}

const styles = StyleSheet.create((theme) => ({
  root: { flex: 1, backgroundColor: theme.colors.bg },
  header: (top: number) => ({
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing[2],
    paddingHorizontal: theme.spacing[5],
    paddingTop: Platform.OS === 'ios' ? theme.spacing[4] : top + theme.spacing[4],
    paddingBottom: theme.spacing[4],
  }),
  title: { flex: 1, textAlign: 'center' },
  submit: { flexGrow: 0 },
  content: (bottom: number) => ({
    paddingHorizontal: theme.spacing[5],
    gap: theme.spacing[4],
    paddingBottom: bottom + theme.spacing[4],
  }),
  field: { gap: COMPOSE_SCREEN_LAYOUT.fieldGap },
  titleLabel: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: theme.spacing[1] },
  titleInput: {
    ...inputReset,
    fontSize: COMPOSE_TEXT.titleSize,
    letterSpacing: COMPOSE_TEXT.titleTracking,
    color: theme.colors.t1,
    paddingTop: theme.spacing[1],
    paddingBottom: theme.spacing[2],
    paddingHorizontal: theme.spacing[1],
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.line,
    ...fontFor('800'),
  },
  bodyLabel: { paddingHorizontal: theme.spacing[1] },
  bodyInput: (fontScale: number) => ({
    ...inputReset,
    fontSize: theme.type.b1.fontSize,
    lineHeight: COMPOSE_TEXT.bodyLine,
    color: theme.colors.t2,
    padding: theme.spacing[1],
    ...iosLineBox(COMPOSE_TEXT.bodyLine, theme.type.b1.fontSize, fontScale),
    paddingTop: theme.spacing[1],
    minHeight: COMPOSE_BODY_HEIGHT + theme.spacing[1] * 2,
    textAlignVertical: 'top',
    ...fontFor('400'),
  }),
}))

export default ComposeScreen
