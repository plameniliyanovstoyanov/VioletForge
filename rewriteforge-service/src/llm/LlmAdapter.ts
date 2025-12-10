import type { RewriteStyle } from '../core/types';

// I define this interface so I can swap stub and real LLM providers without touching the rest of the code.
export interface LlmAdapter {
  rewrite(text: string, style: RewriteStyle): Promise<string>;
}


