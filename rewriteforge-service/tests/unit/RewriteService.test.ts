import { RewriteService } from '../../src/core/RewriteService';
import type { LlmAdapter } from '../../src/llm/LlmAdapter';
import { InMemoryCache } from '../../src/infra/cache/InMemoryCache';
import { ValidationError, type RewriteStyle } from '../../src/core/types';

class FakeAdapter implements LlmAdapter {
  constructor(private readonly label: string) {}

  async rewrite(text: string, style: RewriteStyle): Promise<string> {
    return `${this.label}-${style}:${text}`;
  }
}

describe('RewriteService', () => {
  it('rewrites text in pirate style (happy path)', async () => {
    const adapter = new FakeAdapter('ok');
    const cache = new InMemoryCache<string, any>();
    const service = new RewriteService(adapter, cache);

    const result = await service.rewrite('hello', 'pirate');

    expect(result.rewritten).toBe('ok-pirate:hello');
    expect(result.style).toBe('pirate');
  });

  it('rewrites text in haiku style (happy path)', async () => {
    const adapter = new FakeAdapter('ok');
    const cache = new InMemoryCache<string, any>();
    const service = new RewriteService(adapter, cache);

    const result = await service.rewrite('hello', 'haiku');

    expect(result.style).toBe('haiku');
  });

  it('rewrites text in formal style (happy path)', async () => {
    const adapter = new FakeAdapter('ok');
    const cache = new InMemoryCache<string, any>();
    const service = new RewriteService(adapter, cache);

    const result = await service.rewrite('hello', 'formal');

    expect(result.style).toBe('formal');
  });

  it('throws ValidationError for unsupported style', async () => {
    const adapter = new FakeAdapter('ok');
    const cache = new InMemoryCache<string, any>();
    const service = new RewriteService(adapter, cache);

    await expect(service.rewrite('hello', 'unknown' as any)).rejects.toBeInstanceOf(
      ValidationError,
    );
  });

  it('throws ValidationError for too long text', async () => {
    const adapter = new FakeAdapter('ok');
    const cache = new InMemoryCache<string, any>();
    const service = new RewriteService(adapter, cache);

    const longText = 'x'.repeat(5001);

    await expect(service.rewrite(longText, 'formal')).rejects.toBeInstanceOf(ValidationError);
  });

  it('uses cache and avoids calling adapter on cache hit', async () => {
    const adapter: LlmAdapter = {
      rewrite: jest.fn(async (text: string, style: RewriteStyle) => `generated-${style}:${text}`),
    };
    const cache = new InMemoryCache<string, any>();
    const service = new RewriteService(adapter, cache);

    const first = await service.rewrite('hello', 'formal');
    const second = await service.rewrite('hello', 'formal');

    expect(first.rewritten).toBe(second.rewritten);
    expect((adapter.rewrite as jest.Mock).mock.calls).toHaveLength(1);
  });
});


