import Fastify from 'fastify';
import { env } from '../config/env';
import { registerRewriteRoutes } from './routes/rewrite';

// I keep this factory small so tests can spin up the server without accidentally starting a real listener.
export function buildServer() {
  const app = Fastify({
    logger: true,
  });

  app.get('/health', async () => {
    return { status: 'ok' };
  });

  app.register(registerRewriteRoutes);

  return app;
}

if (require.main === module) {
  const app = buildServer();

  app
    .listen({ port: env.port, host: '0.0.0.0' })
    .then((address) => {
      app.log.info(`RewriteForge service listening at ${address}`);
    })
    .catch((err) => {
      app.log.error(err, 'Failed to start server');
      process.exit(1);
    });
}


