import type { Register, ThemeSetArgs, ThemeStyle } from 'claude-code'

import { makeColors } from './make-colors.js'
import { SCENE } from './scene'

// Dark only: hot steel needs a dark room. Ember marks what you can act on.
export const { theme, problems } = makeColors({
  label: 'Working Heat',
  only: 'dark',
  roles: { accent: '#e8572a', danger: '#d13b52', success: '#7f9c4f', warning: '#e8a320', pro: '#a98bb5' },
  dark: {
    gray: {
      anchors: {
        'surface-0': '#1f1d1b',
        'surface-1': '#232120',
        'surface-2': '#272421',
        'surface-3': '#2c2825',
        'text-primary': '#f2eadd',
        'text-secondary': '#d3c9bb',
        'text-muted': '#b3a99b',
      },
    },
  },
})

const LOOK: ThemeSetArgs = {
  colors: theme,
  // A tinted panel keeps words readable over the steel.
  backdrop: { scene: 'hammered-steel', glass: { blur: 1, tint: '#1f1d1b', opacity: 0.7 } },
}

// Square corners, a lit top edge and a hard shadow, like a plate on a bench.
const STYLE: ThemeStyle = {
  Heading: { fontFamily: ['serif'], fontWeight: 'bold' },
  UserMessage: {
    color: '#f2eadd',
    backgroundColor: '#35302b',
    radius: 2,
    borderColor: '#6a6056',
    borderWidth: 1,
    shadow: { x: 2, y: 3, blur: 0, color: '#0f0d0c' },
    paddingX: 16,
    paddingY: 10,
  },
  ToolUse: { radius: 2 },
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    try {
      await $.theme.set({ ...LOOK, style: STYLE })
    } catch (error) {
      // An older app that doesn't take message styles still gets the colors and the steel.
      $.ui.log(String(error))
      await $.theme.set(LOOK)
    }

    return next(e)
  })

  on('ui.render', { component: 'Backdrop' }, ($, e, next) => {
    if ((e.surface !== 'desktop' && e.surface !== 'mobile') || e.props.scene !== 'hammered-steel') {
      return next(e)
    }

    const { Svg } = $.ui.resolve(e)

    return <Svg source={SCENE} alt="Hammered steel with a bar glowing orange at its tip" />
  })
}
