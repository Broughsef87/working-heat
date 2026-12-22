# Working Heat

The Forge Agency look for Claude: near-black ink or cream paper, a faint gold drafting grid, and your messages drawn as job tickets.

![Mock-up of the theme in dark and light](preview.png)

*A mock-up, not a screenshot.*

It restyles Claude Code sessions in the Claude desktop and mobile apps, and follows the app's light or dark setting. Job-ticket messages and text styling show on desktop only. The terminal and code editors do not draw themes, and permission prompts keep Claude's own look. It changes nothing about how Claude works.

## Install

In the Claude desktop app, click **+** next to the message box, then **Plugins**, then **Add marketplace**. Enter:

```
Broughsef87/working-heat
```

Then choose **Add plugin** for `working-heat`.

At the prompt of a Claude Code terminal session:

```
/plugin install working-heat --marketplace Broughsef87/working-heat
```

From a shell:

```bash
claude plugin install working-heat --marketplace Broughsef87/working-heat
```

To go back to Claude's normal look, turn the plugin off or remove it, then start a new session.

## Change it

The colors and message styles are in `hooks/register.tsx`. The grid is drawn in `hooks/scene.ts`.
