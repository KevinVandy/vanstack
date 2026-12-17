---
name: refine-skills
description: For audits and revisions of coding-agent skills, especially library skills, trigger descriptions, API discovery, and the split between entry points, references and JSDoc.
---

# Refine skills

Read the current skill, every linked reference and the repository's maintenance instructions. Identify the consumer tasks the skill should improve and the mistakes it should prevent. Preserve the maintainer's decisions. Work toward better outcomes without a target reduction in length.

## API discovery

Make `## API discovery` the first section of a library skill. Start at the installed public type entry point. Group exports or declaration paths by task and follow re-exports to the declaration and its JSDoc. Keep this section about finding the API.

For the exact format, including core packages, adapters and transitive dependencies, see [API discovery examples](references/api-discovery.md).

## When the skill should load

Use the words a developer would put in a ticket, including tasks that omit the library name. Reserve the description for when the skill applies. For overlapping skills, alternative vocabulary and requests phrased as manual implementations, see [Descriptions and scope](references/descriptions.md).

## What belongs in the entry point

After discovery, build a short table of contents with useful introductions. Under each plain-language heading, give the default or decisive distinction, then name the cases that need the linked reference. Keep a compact typed example when it changes what agents build.

For examples, defaults, accessibility, edge cases and shared adapter guidance, see [Choosing where guidance lives](references/content.md).

## How to check the revision

Verify the paths and examples from a consumer installation. Review the descriptions, bodies and references together. For testing whether a cut helped, tracing missed reads and comparing shipped size, see [Review and measurement](references/review.md).
