---
name: browser-testing
description: Verify a UI change in a real browser, capture screenshots or recordings, or drive a desktop app or OS dialog. Use after any visible change, for a browser reproduction, and when a check leaves the browser page.
---

# Browser testing

Verify every visible change in the running app. Passing unit tests do not show that a screen works.

## Start the app and sign in

Use the repository's dev script. Reuse a dev server that is already running for this checkout, and note the port it reports.

For local sign-in credentials, look in `.env.local`. A new worktree has no `.env.local` because git ignores the file. Read it from the main worktree, which is the first path in `git worktree list`. The credentials are safe to use. Keep their values out of chat.

## Pick a browser

Google Chrome is not required. Use the first option that works:

1. The host's built-in browser. In T3 Code, load the `preview_*` tools with ToolSearch and open the dev server URL.
2. The Playwright MCP with its bundled Chromium (`--browser chromium`). If it reports a missing executable, call its `browser_install` tool or run `npx playwright install chromium`, then retry.
3. A short Playwright script in the task folder, `.tasks/<id>/`, that calls `chromium.launch()` from the repository's own `@playwright/test`.

A missing or misconfigured browser is a setup problem to fix. Report a browser check as blocked only after all three options fail, and include each error.

## Check the change

Walk the path a user takes to reach the change, and exercise each behavior the request names. Read the console for errors the change introduced.

The check is complete when you have seen each requested behavior on screen in the final state of the code. Repeat the check after any later edit that touches the same screen.

## Screenshots and recordings

Save captures in `.tasks/<id>/screenshots/`. Frame each one around the changed interface so its text and controls stay readable.

During longer work, take a screenshot at each milestone that changes the screen. Show it in chat with a short progress report, then keep working. Captures taken near the end of the task can serve as PR evidence. The `create-pull-request` skill decides which ones to attach.

For an interaction, an animation, or a responsive transition, record a short video or GIF when the browser tool can produce a readable one.

## Outside the browser page

Playwright and the built-in browser stop at the edge of the page. A check needs computer use when it must operate something beyond that edge, such as:

- an OS print dialog or a native file picker
- a desktop app, such as an Electron app or a native simulator
- a second window or app that the page hands off to

Delegate that part to a computer use sub-agent. Load the `model-choice` skill for the provider, model, and effort. In the brief, name the app or window, the exact steps, the state to confirm, and the folder for screenshots. Do everything inside the page yourself with the browser, and delegate only the steps beyond it.

## Report

Give the full local URL you tested, including the port and the route. List what you saw for each behavior, and attach the screenshots. Name any behavior you could not check and why.
