# 08 — Tech Stack

Approved technologies and dependency policy.

## Runtime and workspace

| Layer                   | Technology                            |
| ----------------------- | ------------------------------------- |
| Runtime                 | Node.js 26.15.1                       |
| Package manager         | pnpm 12.31.0                          |
| Workspace orchestration | Turborepo 2.11.18                     |
| Language                | TypeScript 6.0.3                      |
| Data scripting          | Node native TypeScript type stripping |
| SQLite export           | `node:sqlite` `DatabaseSync`          |

`.node-version`, `.nvmrc`, root `engines` and `packageManager` are intentional
consistency points. CI provisions Node through `hieudoanm/open.version.manager`.

## Data package

`@awesome-psychology/data` is dependency-light and framework-independent.

- TypeScript types, parser logic and roadmap validation helpers in
  `resources.ts`/`roadmap.ts`;
- Node built-ins for filesystem, paths and SQLite;
- `typescript` and `prettier` as development dependencies;
- no CSV dependency: the minimal RFC 4180 parser is owned by the project because
  the schema is fixed and small.

The data package must remain safe to import into the static frontend: no
process-dependent behavior in parser/type modules.

## Frontend

| Layer                  | Technology                       |
| ---------------------- | -------------------------------- |
| Framework              | Next.js 16.5.3 App Router        |
| UI runtime             | React 19.3.1 / React DOM 19.3.1  |
| Styling                | Tailwind CSS 4.3.5               |
| Component theme system | daisyUI 5.8.3                    |
| Animation primitives   | motion 15.0.3                    |
| Icons                  | react-icons 5.7.0 (Phosphor set) |
| Font                   | Inter through `next/font/google` |

The landing is a static export:

```ts
output: 'export';
trailingSlash: true;
images: {
  unoptimized: true;
}
```

Production uses `basePath` and `assetPrefix` of `/awesome-psychology` because it
is a GitHub Pages project site.

## Testing and quality

| Purpose              | Technology                                          |
| -------------------- | --------------------------------------------------- |
| Unit/component tests | Vitest 5.1.2                                        |
| DOM environment      | jsdom 31.3.0                                        |
| React tests          | Testing Library 16.3.3 + jest-dom 8.0.0             |
| Coverage             | `@vitest/coverage-v8` 5.1.2                         |
| Linting              | ESLint 10.17.0 + eslint-config-next 16.5.3          |
| Formatting           | Prettier 3.10.3 + prettier-plugin-tailwindcss 0.8.1 |
| README lint          | awesome-lint 2.3.0                                  |
| Visual/manual checks | Playwright 1.66.1 screenshot script                 |
| Git hooks            | Husky 9.1.7 + lint-staged 17.7.1                    |
| Commit format        | commitlint 21.3.0 conventional commits              |

Coverage thresholds are 80% for lines, functions, branches and statements in the
landing package.

## Infrastructure

| Concern               | Technology                                 |
| --------------------- | ------------------------------------------ |
| Hosting               | GitHub Pages                               |
| CI                    | GitHub Actions                             |
| Pages artifact upload | `actions/upload-pages-artifact`            |
| Pages deployment      | `actions/deploy-pages`                     |
| Dependency updates    | Renovate                                   |
| Metadata API          | GitHub REST API through `enrich-github.ts` |

No database server, backend framework, authentication provider, analytics
service or hosted search service is part of the approved architecture.

## Dependency policy

1. Dependencies use exact versions in package manifests and are locked in
   `pnpm-lock.yaml`.
2. Prefer small dependency footprints, especially in the data package.
3. Do not add a library for functionality already adequate in Node/browser
   standards.
4. Do not add server-only dependencies to the data parser or client bundle.
5. Heavy visual/end-to-end tooling must remain development-only.
6. Renovate updates are batch-reviewed through pull requests; do not bypass
   lockfile verification.
7. New dependencies should be established, maintained releases rather than
   freshly published unvetted versions.
8. Supply-chain constraints in `.npmrc`/workspace configuration must not be
   weakened to make builds pass.

## Approved implementation conventions

- Arrow-function React components.
- Explicit TypeScript types on exported data and component props.
- No `any` unless justified at a boundary and narrowed immediately.
- Keep files focused and approximately under 200 lines where practical.
- Keep domain parsing/derivation in `@awesome-psychology/data`, not duplicated
  in page components.
- Use daisyUI semantic tokens rather than hard-coded colors.
- Follow the shared molecule component contract for Navbar/Footer/ThemeToggle
  while adapting copy to this project.

## Non-approved additions without design review

- serverless functions or API routes;
- remote search services;
- analytics/telemetry SDKs;
- authentication/account systems;
- content-management systems;
- scraping frameworks embedded in production UI;
- alternative README generators or duplicate data pipelines.
