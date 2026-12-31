# AGENTS.md

## What Monguito is

Monguito is a lightweight MongoDB abstract repository implementation for Node.js apps, built on Mongoose. It lets developers create custom MongoDB repositories fast and easily: basic CRUD operations, polymorphic domain models, and optional transactions via the transactional repository.

## Repository structure

- **Monguito root**: the published library. Source in `src/`, tests in `test/`, docs in `docs/`.
- **NestJS example**: `examples/nestjs-mongoose-book-manager/`, a standalone NestJS app that consumes Monguito. It has its own `package.json`, lockfile and tests.

## Where to look

- [`README.md`](README.md): library usage and API
- [`CONTRIBUTING.md`](CONTRIBUTING.md): contribution and PR process
- [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md): code of conduct
- [`SECURITY.md`](SECURITY.md): security policy
- [`docs/`](docs/): ADRs, changelogs and maintenance guides
- [`examples/nestjs-mongoose-book-manager/README.md`](examples/nestjs-mongoose-book-manager/README.md): the example app
