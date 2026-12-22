import type { Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Every value here is a token from The Forge Agency design system.
// Gold marks text you can follow. Orange is rare: filled buttons and little else.
export const { theme, problems } = makeColors({
  label: 'The Forge Agency',
  roles: {
    accent: {
      seed: '#c9461c',
      // 450 and 500 are the orange button and its hover. 300 and 600 are gold as text.
      stops: { 300: '#e8a320', 450: '#c9461c', 500: '#b53e17', 600: '#8a5a00' },
    },
    danger: '#dc2626',
    success: '#10b981',
    warning: '#eac100',
    pro: '#7c8796',
  },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#05070c',
        'surface-1': '#0a0d14',
        'surface-2': '#0f141d',
        'surface-3': '#141a26',
        'text-primary': '#eaeaea',
        'text-secondary': '#c8cfd8',
        'text-muted': '#95a0ae',
      },
    },
  },
  light: {
    gray: {
      anchors: {
        'surface-0': '#f5f1ea',
        'surface-1': '#ffffff',
        'surface-2': '#ffffff',
        'surface-3': '#ffffff',
        'text-primary': '#1b1916',
        'text-secondary': '#4e4941',
        'text-muted': '#645e54',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  // The grid is faint enough to read over, so the panels need only a light veil.
  backdrop: { scene: 'drafting-grid', glass: { blur: 0, opacity: 0.3 } },
}

// The job ticket: a flat panel, a hairline frame, a gold top edge and a
// 17-point registration tick on each corner. The frame sits 9 points in.
const tick = (x: number, y: number) =>
  `M${x - 8.5} ${y - 0.5}h17v1h-17ZM${x - 0.5} ${y - 8.5}h1v8h-1ZM${x - 0.5} ${y + 0.5}h1v8h-1Z`

const STYLE: ThemeStyle = {
  Text: { fontFamily: ['sans'], fontSize: 15, lineHeight: 25 },
  Heading: { fontFamily: ['serif'], fontWeight: 'semibold', letterSpacing: -0.3 },
  UserMessage: {
    color: 'text-primary',
    backgroundColor: 'surface-1',
    fill: {
      vector: {
        viewBox: 64,
        slice: 20,
        paths: [
          { d: 'M9 9H55V55H9Z', color: 'surface-1' },
          { d: 'M9 9H55V55H9ZM10 10V54H54V10Z', color: 'border-strong' },
          { d: 'M9 8H55V10H9Z', color: 'text-accent' },
          { d: [tick(9, 9), tick(55, 9), tick(9, 55), tick(55, 55)].join(''), color: 'text-accent' },
        ],
      },
    },
    shadow: 'none',
    paddingX: 26,
    paddingTop: 21,
    paddingBottom: 20,
  },
  ToolUse: {
    color: 'text-secondary',
    fontFamily: ['mono'],
    backgroundColor: 'surface-1',
    borderColor: 'border',
    borderWidth: 1,
    radius: 2,
    paddingX: 10,
    paddingY: 4,
  },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      await $.theme.set({ ...LOOK, style: STYLE })
    } catch (error) {
      // An older app that doesn't take message styles still gets the colors and the grid.
      $.ui.log(String(error))
      await $.theme.set(LOOK)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'drafting-grid') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="A faint gold drafting grid" />
  })
}
