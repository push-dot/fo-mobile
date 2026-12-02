import { Box, DropdownMenu, DropdownMenuItem, HorizontalDivider, RNHostView, Text as ComposeText } from '@expo/ui/jetpack-compose'
import { Fragment } from 'react'
import { fillMaxSize, selectable } from '@expo/ui/jetpack-compose/modifiers'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { radius, useColors } from '@/theme'
import { COMPOSE_BOLD, MENU_ICON } from './constants'
import Icon from './icon'
import { menuSections } from './menu-action'
import NativeHost from './native-host'
import Text from './text'
import type { MenuAnchorProps } from './types'

const MenuAnchor = ({ actions, open, onClose, children }: MenuAnchorProps) => {
  const c = useColors()
  const sections = menuSections(actions)
  return (
    <View>
      {children}
      <NativeHost pointerEvents="none" style={StyleSheet.absoluteFill}>
        <DropdownMenu expanded={open} onDismissRequest={onClose} color={c.card} cornerRadius={radius.lg}>
          <DropdownMenu.Trigger>
            <Box modifiers={[fillMaxSize()]} />
          </DropdownMenu.Trigger>
          <DropdownMenu.Items>
            {sections.map((s, si) => (
              <Fragment key={s.key}>
                {si > 0 ? <HorizontalDivider color={c.line} /> : null}
                {s.title ? (
                  <RNHostView matchContents>
                    <Text v="c2" weight="700" color="t3" accessibilityRole="header" style={styles.title}>
                      {s.title}
                    </Text>
                  </RNHostView>
                ) : null}
                {s.actions.map((a) => {
                  const ink = a.destructive ? c.red : c.t1
                  const trailing = s.check === 'trailing'
                  const choice = !trailing && s.actions.some((x) => x.selected !== undefined)
                  const pick = () => (onClose(), a.onPress())
                  return (
                    <Fragment key={a.key}>
                      <DropdownMenuItem
                        onClick={pick}
                        elementColors={{ textColor: ink }}
                        modifiers={choice ? [selectable(!!a.selected, pick, 'radioButton')] : undefined}
                      >
                        {a.icon || choice ? (
                          <DropdownMenuItem.LeadingIcon>
                            <RNHostView matchContents>
                              {a.icon ? (
                                <Icon name={a.icon} size={MENU_ICON.icon} color={ink} />
                              ) : a.selected ? (
                                <Icon name="check" size={MENU_ICON.check} color="t1" />
                              ) : (
                                <View style={styles.checkSpace} />
                              )}
                            </RNHostView>
                          </DropdownMenuItem.LeadingIcon>
                        ) : null}
                        <DropdownMenuItem.Text>
                          <ComposeText style={trailing && a.selected ? COMPOSE_BOLD : undefined}>{a.label}</ComposeText>
                        </DropdownMenuItem.Text>
                        {trailing && a.selected ? (
                          <DropdownMenuItem.TrailingIcon>
                            <RNHostView matchContents>
                              <Icon name="check" size={MENU_ICON.check} color="acText" />
                            </RNHostView>
                          </DropdownMenuItem.TrailingIcon>
                        ) : null}
                      </DropdownMenuItem>
                    </Fragment>
                  )
                })}
              </Fragment>
            ))}
          </DropdownMenu.Items>
        </DropdownMenu>
      </NativeHost>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  title: { paddingHorizontal: theme.spacing[3], paddingTop: theme.spacing[2], paddingBottom: theme.spacing[1] },
  checkSpace: { width: MENU_ICON.check, height: MENU_ICON.check },
}))

export default MenuAnchor
