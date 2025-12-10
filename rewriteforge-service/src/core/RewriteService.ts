import type { Cache } from '../infra/cache/InMemoryCache';
import type { LlmAdapter } from '../llm/LlmAdapter';
import { ValidationError, type RewriteResult, type RewriteStyle } from './types';

const MAX_TEXT_LENGTH = 5000;
const SUPPORTED_STYLES: RewriteStyle[] = ['pirate', 'haiku', 'formal'];

// I keep validation, caching and LLM calls inside this service so HTTP handlers stay very thin.
export class RewriteService {
  constructor(
    private readonly adapter: LlmAdapter,
    private readonly cache: Cache<string, RewriteResult>,
  ) {}

  async rewrite(text: string, style: RewriteStyle): Promise<RewriteResult> {
    this.validate(text, style);

    const key = this.buildCacheKey(text, style);
    const cached = this.cache.get(key);
    if (cached) {
      return cached;
    }

    const rewritten = await this.adapter.rewrite(text, style);
    const result: RewriteResult = {
      original: text,
      rewritten,
      style,
    };
    this.cache.set(key, result);
    return result;
  }

  private validate(text: string, style: RewriteStyle) {
    if (!SUPPORTED_STYLES.includes(style)) {
      throw new ValidationError(`Unsupported style: ${style}`);
    }
    if (!text || typeof text !== 'string') {
      throw new ValidationError('Text is required');
    }
    if (text.length > MAX_TEXT_LENGTH) {
      throw new ValidationError(`Text exceeds maximum length of ${MAX_TEXT_LENGTH} characters`);
    }
  }

  private buildCacheKey(text: string, style: RewriteStyle): string {
    return `${style}:${text}`;
  }
}


