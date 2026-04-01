# sveltekit-sentry

## Recreate

To recreate this project with the same configuration:

```sh
npx sv@0.13.1 create --template minimal --types ts --add sveltekit-adapter="adapter:node" --install npm .
npm install @sentry/sveltekit@10.47.0 --save
```

Follow instructions from https://docs.sentry.io/platforms/javascript/guides/sveltekit/manual-setup/
- `src/hooks.client.ts`: configure Sentry and `handleError` hook for the client
- `svelte.config.js`: set `config.kit.experimental.instrumentation.server = true`
- `src/instrumentation.server.ts`: configure Sentry for the server
- `src/hooks.server.ts`: configure `handleError` and `handle` hooks for the server
- `vite.config.ts`: set `build.sourcemap = true` and configure `sentrySvelteKit` plugin
