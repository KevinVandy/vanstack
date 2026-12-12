---
name: writing-examples
description: "Write or edit a runnable example app for a TanStack library, such as one in an `examples/` folder. Use when adding an example for a feature, changing one, or reviewing one."
---

# Writing examples

A TanStack example shows the library's headless logic. Write it **direct**: the reader sees the library's own functions, called with literal arguments, and can copy any one call into their app.

## Steps

1. **Read two sibling examples** for the same framework. Match their layout, `package.json`, and tone.
2. **Write it** by the rules below, with one section for each use of the feature.
3. **Register it** wherever its siblings are listed, such as the docs navigation.
4. **Verify.** Type-check, lint, and build it. Then load the `browser-testing` skill and exercise every section.
5. **Read it as a newcomer.** Each library call should work when copied alone. Rewrite any call that depends on something defined elsewhere in the file.

## Rules

- **Call the library directly.** Pass literal arguments at the call site, as the docs do, and repeat a literal wherever it is used. Wrappers hide the API: constants that hold a call's arguments, data arrays mapped into library calls, and components or helpers with their own types.
- **Keep the relevant code in the entry file.** tanstack.com opens an example on its main file, such as `src/index.tsx`, so that file should show every library call the example is about. Move a sub-component to a `components` folder only when it is an implementation detail. Follow the framework's own file structure where it requires more files.
- **Let the library infer types.** Import a library type only where a signature in the example needs one.
- **Use just enough CSS to make the example work.** Styling is app detail that gets in the way of the logic. Plain markup and a few layout rules are the target. Style more only when the example exists to show a specific component library.
- **Treat friction as a library finding.** When the direct form needs a cast or a workaround to compile, users will hit that gap too. Report it, then propose fixing the library or ask.
