## RewriteForge Service

Small Fastify + TypeScript service for rewriting text into different styles using an LLM adapter
or a local stub.

### Endpoints

- `GET /health` → `200 { "status": "ok" }`
- `POST /v1/rewrite`
  - body: `{ "text": string, "style": "pirate" | "haiku" | "formal" }`
  - `style` is optional and defaults to `"formal"`.

Constraints:

- Only the three listed styles are accepted; unknown styles return HTTP `400`.
- Maximum length is 5000 characters; longer payloads result in HTTP `400`.

### Running locally

From the monorepo root:

```bash
npm install
npm run dev -w rewriteforge-service
```

The service starts on port `3000` by default (configurable via `PORT` env var).

### Running tests

```bash
npm test -w rewriteforge-service
```

This runs unit tests (including cache behaviour) and an integration test for `/v1/rewrite`.

### Configuration

Configuration is driven purely by environment variables:

- `PORT` – HTTP port (default: `3000`).
- `OPENAI_API_KEY` – if present, enables the `OpenAILlmAdapter`; otherwise a stub adapter is used.

When no API key is configured, the local stub adapter wraps text as:

```text
[*pirate*] original text
```

### Architecture

- `src/http` – Fastify server and HTTP routes (pure transport layer).
- `src/core` – `RewriteService` domain logic:
  - validates style and text constraints
  - checks cache
  - calls LLM adapter on cache miss
  - returns `{ original, rewritten, style }`.
- `src/llm` – LLM adapter abstraction and implementations:
  - `LlmAdapter` interface
  - `OpenAILlmAdapter` (not used in tests but ready for real integration)
  - `StubLlmAdapter` (default when no key is set).
- `src/infra/cache` – in-memory cache abstraction used by `RewriteService`.
- `src/config/env.ts` – environment parsing and defaults.

### Docker

To build and run the service in Docker (from inside `rewriteforge-service/`):

```bash
docker build -t rewriteforge-service .
docker run -p 3000:3000 rewriteforge-service
```

The container runs the compiled Node service from `dist/http/server.js`.

### Trade-offs and next steps

- Cache is an in-memory map; adding TTLs and a pluggable cache interface (e.g. Redis) would
  make it production-ready.
- The OpenAI adapter is intentionally minimal and not exercised in tests; adding richer
  prompt engineering and better error mapping would be a natural improvement.
- Additional logging/metrics and structured error codes could be added to support observability
  and client debugging at scale.


