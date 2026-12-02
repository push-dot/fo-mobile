import { useEffect, useMemo, useRef, useState } from 'react'
import { Animated, View } from 'react-native'
import Svg, { Circle, Ellipse, Path } from 'react-native-svg'
import { StyleSheet } from 'react-native-unistyles'
import { useColors, useThemeMode } from '@/theme'
import { MASCOT_FACE } from '@/theme/constants'
import { mascotAccent, mascotPalette } from '@/theme/mascot'
import { useReduceMotion } from '@/shared/hooks/use-reduce-motion'
import { BADGE, BODY, DOTS, EYE, EYE_REACH, EYES, EYES_AT, FILL, FOLD_IN, FOLD_OUT, HOLD, MARK, MASCOT_SIZE, MOUTH, SMILE_WIDTH, SMILES, SPARKS, STILL, UNREAD, MASCOT_UNITS } from './constants'
import { DRIVERS, layersOf, newDrivers } from './layers'
import MascotLayer from './mascot-layer'
import { resolveMotion } from './motion'
import type { MascotProps } from './types'
import { useSettledState } from '@/shared/hooks/use-settled-state'

const Mascot = ({ size = MASCOT_SIZE, state = 'idle', color = 'push', motion = STILL, unread = false, accessibilityLabel }: MascotProps) => {
  const accent = mascotAccent(useColors())
  const pal = mascotPalette(color, useThemeMode())
  const shown = useSettledState(state)
  const resolved = resolveMotion(motion, useReduceMotion())
  const delayMs = resolved.mode === 'animate' ? (resolved.delayMs ?? 0) : 0
  const [drivers] = useState(newDrivers)
  const moves = resolved.mode !== 'still'
  const layers = useMemo(() => layersOf(shown, moves, size, drivers), [shown, moves, size, drivers])

  const entered = useRef(false)
  const holding = useRef(true)
  useEffect(() => {
    entered.current = false
  }, [shown])
  useEffect(() => {
    if (resolved.mode === 'still') return
    if (resolved.mode === 'frame3') {
      if (holding.current) return
      holding.current = true
      DRIVERS.forEach((name) => drivers[name].stopAnimation(() => holding.current && drivers[name].setValue(HOLD[name])))
      return
    }
    holding.current = false
    const runs = entered.current ? layers.loops : [...layers.loops, ...layers.entry]
    ;[drivers.body, drivers.blink, drivers.dots].forEach((driver) => driver.setValue(0))
    ;[drivers.look, drivers.spark].forEach((driver) => driver.setValue(entered.current ? 1 : 0))
    entered.current = true
    const timer = setTimeout(() => runs.forEach((run) => run.start()), delayMs)
    return () => {
      clearTimeout(timer)
      runs.forEach((run) => run.stop())
    }
  }, [layers, drivers, delayMs, resolved.mode])

  const unit = size / MASCOT_UNITS
  const eyes = EYES[shown]
  const mark = MARK[shown]
  const labelled = accessibilityLabel != null

  return (
    <View
      accessible={labelled}
      accessibilityRole={labelled ? 'image' : undefined}
      accessibilityLabel={accessibilityLabel}
      accessibilityElementsHidden={!labelled}
      importantForAccessibility={labelled ? 'yes' : 'no-hide-descendants'}
      style={[styles.box(size), styles.passThrough]}
    >
      <Animated.View key={moves ? 'moves' : 'still'} style={[styles.box(size), layers.body]}>
        <Svg {...FILL} viewBox="0 0 100 100">
          <Path d={BODY} fill={pal.body} />
          <Path d={FOLD_OUT} fill={pal.foldDark} />
          <Path d={FOLD_IN} fill={pal.foldLight} />
          {eyes === 'smile'
            ? SMILES.map((d) => <Path key={d} d={d} fill="none" stroke={MASCOT_FACE.eye} strokeWidth={SMILE_WIDTH} strokeLinecap="round" />)
            : null}
          <Path d={MOUTH.d} transform={MOUTH.transform} fill={MASCOT_FACE.mouth} />
        </Svg>
        {eyes === 'smile'
          ? null
          : EYES_AT.map((eye) => (
              <MascotLayer key={eye.x} x={eye.x} y={eye.y} reach={EYE_REACH} unit={unit} style={layers.eyes}>
                <Ellipse cx={eye.x} cy={eye.y} rx={EYE.rx} ry={EYE.ry} transform={`rotate(${EYE.tilt} ${eye.x} ${eye.y})`} fill={MASCOT_FACE.eye} />
                <Ellipse
                  cx={eye[eyes].x}
                  cy={eye[eyes].y}
                  rx={EYE.pupilRx}
                  ry={EYE.pupilRy}
                  transform={`rotate(${EYE.tilt} ${eye[eyes].x} ${eye[eyes].y})`}
                  fill={MASCOT_FACE.pupil}
                />
              </MascotLayer>
            ))}
        {mark === 'dots'
          ? DOTS.xs.map((x, i) => (
              <MascotLayer key={x} x={x} y={DOTS.y} reach={DOTS.r} unit={unit} style={layers.dots[i]}>
                <Circle cx={x} cy={DOTS.y} r={DOTS.r} fill={accent.thinkDot} />
              </MascotLayer>
            ))
          : null}
        {mark === 'badge' ? (
          <MascotLayer x={BADGE.x} y={BADGE.y} reach={BADGE.r} unit={unit}>
            <Circle cx={BADGE.x} cy={BADGE.y} r={BADGE.r} fill={accent.helpBadge} />
            <Path d={BADGE.bar} stroke={accent.helpMark} strokeWidth={BADGE.barWidth} strokeLinecap="round" />
            <Circle cx={BADGE.x} cy={BADGE.dotY} r={BADGE.dotR} fill={accent.helpMark} />
          </MascotLayer>
        ) : null}
        {mark === 'sparks' && layers.spark
          ? SPARKS.map((s) => (
              <MascotLayer key={s.d} x={s.x} y={s.y} reach={s.reach} unit={unit} style={layers.spark}>
                <Path d={s.d} fill={accent.doneSpark} />
              </MascotLayer>
            ))
          : null}
      </Animated.View>
      {unread ? (
        <MascotLayer x={UNREAD.x} y={UNREAD.y} reach={UNREAD.ring} unit={unit}>
          <Circle cx={UNREAD.x} cy={UNREAD.y} r={UNREAD.ring} fill={accent.ring} />
          <Circle cx={UNREAD.x} cy={UNREAD.y} r={UNREAD.r} fill={accent.unread} />
        </MascotLayer>
      ) : null}
    </View>
  )
}

const styles = StyleSheet.create(() => ({
  box: (size: number) => ({ width: size, height: size }),
  passThrough: { pointerEvents: 'none' },
}))

export default Mascot
