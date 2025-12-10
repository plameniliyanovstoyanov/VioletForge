import type { FastifyInstance } from 'fastify';
import { RewriteService } from '../../core/RewriteService';
import { InMemoryCache } from '../../infra/cache/InMemoryCache';
import { OpenAILlmAdapter } from '../../llm/OpenAILlmAdapter';
import { StubLlmAdapter } from '../../llm/StubLlmAdapter';
import { env } from '../../config/env';
import { ValidationError, type RewriteStyle } from '../../core/types';

// I create the service and adapters here so this route only handles HTTP calls.
export async function registerRewriteRoutes(app: FastifyInstance) {
  const adapter = env.openAiApiKey
    ? new OpenAILlmAdapter(env.openAiApiKey)
    : new StubLlmAdapter();
  const cache = new InMemoryCache<string, { original: string; rewritten: string; style: RewriteStyle }>();
  const service = new RewriteService(adapter, cache);

  app.post(
    '/v1/rewrite',
    async (request, reply): Promise<void> => {
      const body = request.body as { text?: string; style?: RewriteStyle };
      const text = body.text ?? '';
      const style: RewriteStyle = (body.style ?? env.defaultStyle) as RewriteStyle;

      try {
        const result = await service.rewrite(text, style);
        reply.code(200).send(result);
      } catch (error) {
        if (error instanceof ValidationError) {
          reply.code(error.statusCode).send({ error: error.message });
          return;
        }

        request.log.error({ err: error }, 'Unexpected error while rewriting text');
        reply.code(500).send({ error: 'Internal server error' });
      }
    },
  );
}


