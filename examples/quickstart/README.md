# Nitro.js SSR Quickstart

A server-rendered task board demonstrating Nitro's Vite plugin, file-based
routes, hydration, and React-local `useSignal` state hook.

## Run it

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. The page content is rendered on the server,
then hydrated in the browser. Add a task or check one off to see the component
update through Nitro's signal API.

To create the production SSR handler bundle:

```bash
npm run build
```

The server entry is `src/entry.server.tsx`, the client hydration entry is
`src/entry.client.tsx`, and `src/routes.tsx` defines the shared route table used
by server rendering and browser hydration. The build outputs the SSR handler
bundle in `dist/entry.server.js`.
