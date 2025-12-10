## VioletForge Monorepo

This monorepo contains two TypeScript projects:

- **country-explorer** – React 18 frontend to browse countries, manage favourites, and add notes.
- **rewriteforge-service** – Fastify-based backend service to rewrite text into different styles.

Both projects share common linting and formatting configuration and follow a modular, testable architecture.

### Getting started

Install dependencies at the root (this installs all workspace dependencies):

```bash
npm install
```

### Running projects

- **Country Explorer (frontend)**
  - Dev server: `npm run dev -w country-explorer`
  - Unit tests: `npm test -w country-explorer`
  - E2E tests (Playwright): `npm run test:e2e -w country-explorer`

- **RewriteForge Service (backend)**
  - Dev server: `npm run dev -w rewriteforge-service`
  - Tests: `npm test -w rewriteforge-service`
  - Docker: from `rewriteforge-service/` run `docker build -t rewriteforge-service .` then `docker run -p 3000:3000 rewriteforge-service`

Playwright is used for the small E2E suite because it comes with its own test runner, integrates
cleanly with the Vite dev server, and has solid TypeScript-first APIs without the heavier Cypress setup.

The backend follows a small layered layout: Fastify HTTP handlers on top, a `RewriteService` that owns
validation/caching/LLM calls, and pluggable LLM adapters (real OpenAI vs stub) behind a common interface,
all configured only via environment variables (e.g. `PORT`, `OPENAI_API_KEY`).

See each project's README for details on architecture, decisions, and next steps.


