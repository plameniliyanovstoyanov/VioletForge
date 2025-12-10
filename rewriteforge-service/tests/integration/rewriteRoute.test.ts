import { buildServer } from '../../src/http/server';

describe('POST /v1/rewrite (integration)', () => {
  it('rewrites text with default (formal) style', async () => {
    const app = buildServer();

    const response = await app.inject({
      method: 'POST',
      url: '/v1/rewrite',
      payload: {
        text: 'Hello world',
      },
    });

    expect(response.statusCode).toBe(200);
    const json = response.json() as { original: string; rewritten: string; style: string };
    expect(json.original).toBe('Hello world');
    expect(json.style).toBe('formal');
    expect(typeof json.rewritten).toBe('string');
  });
});


