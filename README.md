# Working Heat

A theme for Claude: charcoal, ember orange and warm off-white over hammered steel, with a bar that glows at its tip.

![Mock-up of the theme](preview.png)

*A mock-up, not a screenshot.*

It restyles Claude Code sessions in the Claude desktop and mobile apps: the background, colors, message bubbles and headings. It is always dark. The terminal and code editors do not draw themes, and permission prompts keep Claude's own look. It changes nothing about how Claude works.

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

The colors and message styles are in `hooks/register.tsx`. The steel is drawn in `hooks/scene.ts`.
