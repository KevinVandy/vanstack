# Descriptions and scope

Draft the description from real requests before looking at the export list. Include the environment, the tasks and the terms that distinguish this skill from its neighbors. A user might ask for the visible feature, a bug fix or the low-level mechanism they expect to write.

For a fictional data adapter, a useful description would be:

> For data fetching in UI components, including loading and error states, paginated lists, infinite scrolling, stale results after edits, and replacing manual fetch effects.

The description covers several routes into the same work. The body explains which API to choose. Keep setup steps, commands, mandatory practices and advice to read other files out of the description.

## Check the boundaries

- Try a request that names the package and a realistic product ticket that omits it. Include common alternate names when they lead to the same feature.
- Try a near miss. A request to style an existing list should be distinguishable from adding pagination.
- Read sibling descriptions side by side. Route shared library behavior to core, framework integration to the adapter and substantial independent workflows to their own skills.
- Keep the host's required metadata and generated description sources in sync. Check what the consumer actually sees in the skill index.

If the right skill never opens, test the description and delivery mechanism first. If it opens but the relevant reference stays unread, revise the heading or the sentence beside that link.
