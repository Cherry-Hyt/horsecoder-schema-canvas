# HorseCoder Schema Canvas

A Next.js application featuring a visual data-schema editor. The editor supports draggable tables and areas, field editing and reordering, relations, JSON import/export, a full-canvas field table, and compact table nodes.

## Requirements

- Node.js 20 or newer
- pnpm 10

## Development

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. The schema editor is available from the conversation panel's Data Schema view. Other application features depend on HorseCoder backend services and may not work without access to those services. For local development, optional proxy destinations can be configured with `PROXY_MALL_DIALOGUE`, `PROXY_APP_IM`, `PROXY_HORSECODER_STORAGE`, `PROXY_HORSECODER_IDENTITY`, and `PROXY_HORSECODER_PAY` (each a base URL, without a trailing slash).

## Included dependencies

`vendor/visual-core` is a snapshot of `@horsecoder/visual-core` (package metadata declares MIT). The repository also includes a prebuilt `@horsecoder/flow` package in `node_horsecoder`. Neither dependency needs an internal package registry for installation.

## Current limitations

- The canvas schema and its saved versions live only in the current browser session. Export JSON before refreshing to keep a copy. Server-side schema persistence and read-back are not connected.
- Changing a field's type changes only the local schema definition; it does not migrate existing server-side data.
- Production builds may require working backend/static-export configuration in your environment.
