import type { LlmAdapter } from './LlmAdapter';
import type { RewriteStyle } from '../core/types';

export class StubLlmAdapter implements LlmAdapter {
  async rewrite(text: string, style: RewriteStyle): Promise<string> {
    return `[*${style}*] ${text}`;
  }
}


