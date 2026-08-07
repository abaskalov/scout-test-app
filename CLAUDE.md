# Scout Test App

Small React task manager used to test the Scout agent workflow.

## Scope

- Keep the app and changes intentionally small.
- Treat explicitly marked bugs in `src/` as Scout fixtures; fix them only when the current task requests it.
- `package.json` owns commands and dependencies. Do not copy version or file inventories into this document.

## Rules

- TypeScript strict mode
- No `as any`, `@ts-ignore`
- `.github/workflows/pages.yml` deploys pushes to `main`. Do not commit or push unless explicitly requested.
