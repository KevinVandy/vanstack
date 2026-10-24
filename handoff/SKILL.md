---
name: handoff
description: Compact the current conversation into a copyable Markdown handoff for another agent or session to pick up. Use when the user asks for a handoff or continuation prompt.
disable-model-invocation: true
---

Write a concise handoff so a fresh agent can continue the work. Return it in one fenced `markdown` code block in chat. Do not create or modify a file unless the user explicitly asks for one.

Include a "Suggested skills" section naming relevant available skills for the next agent to use. Omit the section when no skill applies.

Do not duplicate content already captured in other artifacts (specs, plans, ADRs, issues, commits, diffs). Reference them by path or URL instead.

Redact any sensitive information, such as API keys, passwords, or personally identifiable information.

If the user describes what the next session will focus on, tailor the handoff accordingly.
