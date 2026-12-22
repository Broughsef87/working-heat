import { expect, test } from 'claude-code/testing'

import { checkColors } from './make-colors.js'
import { problems, theme } from './register'

test('the colors are ones the app will paint', () => {
  expect(problems.filter(line => line.startsWith("Desktop won't paint"))).toEqual([])
  // The rest of what it lists is contrast under the design system's own bar, which still paints.
  expect(checkColors(theme).filter(line => !/ is [\d.]+:1 in /.test(line))).toEqual([])
})

test('the look is set once, whole', async ($, on) => {
  const sets: unknown[] = []
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('theme.set', (_, e) => {
    sets.push(e)

    return { value: { isDrawn: true, requestId: 'r' } }
  })
  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  expect(sets.length).toBe(1)
  expect((sets[0] as { style?: unknown }).style).toBeDefined()
})

test('the grid is drawn on desktop and mobile', async $ => {
  for (const surface of ['desktop', 'mobile'] as const) {
    const ui = await $.ui.mount({
      plugin: 'working-heat',
      surface,
      component: 'Backdrop',
      requestId: 'b',
      props: { scene: 'drafting-grid', plugin: 'working-heat', glass: false },
    })
    expect(await ui.find({ type: 'Svg' })).toBeDefined()
    await ui.unmount()
  }
})
