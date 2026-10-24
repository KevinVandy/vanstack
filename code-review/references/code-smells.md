# Code-smell prompts

Use these as prompts while reviewing changed code. Report a concern only when the diff provides a concrete example and a plausible cost. A project convention can justify a pattern that would otherwise look odd.

| Smell | What to check |
| --- | --- |
| Mysterious name | Does a new name conceal what a value or operation means? |
| Duplicated code | Does the change repeat the same logic where one shared implementation would stay clearer? |
| Feature envy | Does a method mostly operate on another object's data and belong closer to that data? |
| Data clumps | Do the same related fields travel together across new APIs? |
| Primitive obsession | Does a string or number represent a domain concept that needs its own type or validation? |
| Repeated switches | Does the same conditional on a type recur across changed code? |
| Shotgun surgery | Would one future behavior change require edits in many newly coupled places? |
| Divergent change | Does one changed module now carry unrelated responsibilities? |
| Speculative generality | Does the change add abstraction for a requirement that does not exist? |
| Message chains | Does a caller depend on a long navigation path through other objects? |
| Middle man | Does a new layer only forward calls without adding a useful boundary? |
| Refused bequest | Does a new subtype ignore much of the contract it inherits? |

Adapted from the code-smell list in [Matt Pocock's code-review skill](https://github.com/mattpocock/skills/blob/main/skills/engineering/code-review/SKILL.md).
