# API discovery examples

Inspect the consumer's installed version. Resolve the public import through the package manifest and follow its type exports. Verify every filename and symbol. Use the actual paths even when the source tree has a simpler layout. In another language, start at the equivalent public interface.

These examples use a fictional data client. Substitute verified package details. Pick the form that makes the consumer's next lookup shortest.

## Core package with several declaration files

```md
## API discovery

Start at `node_modules/@example/data/dist/index.d.ts`. Follow the public export to its declaration and read the JSDoc before choosing options.

- Queries and results: `query.d.ts` (`createQuery`, `QueryResult`).
- Cache lifetime and invalidation: `cache.d.ts` (`CacheOptions`, `invalidate`).
- Pagination: `pages.d.ts` (`PageCursor`, `fetchPage`).
```

## Framework adapter with a small public entry point

```md
## API discovery

Find the public export in `node_modules/@example/ui-data/dist/index.d.ts`. Read the declaration with its JSDoc. For queries see `useQuery.d.ts`.

- **Queries:** `useQuery`, `useQueries`.
- **Context:** `DataProvider`, `useDataClient`.
- **Pagination:** `usePages`, `usePageStatus`.

Follow `CacheOptions` to `@example/data/dist/cache.d.ts`. If only the adapter is installed at the project root, resolve the core package from the adapter's real directory.
```

## Check the lookup

Try the path in a project that installs only the public adapter. With pnpm, a transitive dependency may be visible only after following the adapter symlink. Include the shortest verified fallback. If declarations are bundled, name the symbol to search for in the bundle.

Keep the inventory scannable. Include easily missed capabilities alongside the common API. Leave signatures, option tables and implementation details in the installed declarations. Put decisions about which form to use under the next task heading.
