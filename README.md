# NightShift Notifier

NightShift Notifier is a personal productivity kit for late-night learners who balance deep work with the occasional dive into web3 culture. It tracks curated learning goals, nudges you toward daily progress, and can optionally pull drop alerts from connected wallets so that curiosity stays in sync with the latest NFT buzz.

## What it does
- Keeps a learning-focused backlog written in plain JSON, logging progress as soon as the night settles in.
- Sends local reminders (console + optional push hooks) so nothing slips while you chase deadlines.
- Stores integrations for wallet watchlists with a lightweight caching layer, so NFT gossip is accessible even without firing up a browser.

## Built With
- Node.js + TypeScript for a flexible CLI and scripts.
- Easy JSON storage so the tool can run without a server.
- Simple utilities around `node-fetch`/`axios` for toy wallet polling.

## Planning
- `planner.ts` bundles nightly checklists so the busiest nights feel guided.
- Each plan reflects your most unfinished goals plus tag-based checkpoints.

## Roadmap
1. Initial project scaffolding with docs and a goals store.
2. Core data layer for goals + command helpers.
3. Notification workflow for nightly check-ins.
4. Optional wallet observer that hits public APIs for NFT drops.
5. Supporting scripts (seed data, handy CLI helpers.

## Scripts & helpers
- `npm run dev` boots the CLI through `ts-node` for quick iteration.
- `npm run test` runs the lightweight goal-store smoke check inside `tests/`.
- `npx ts-node scripts/runNightly.ts` ties together goals, planner, and insights for a nightly digest.
- `npx ts-node scripts/watchWallets.ts` polls configured wallets and surfaces friendly drops.
