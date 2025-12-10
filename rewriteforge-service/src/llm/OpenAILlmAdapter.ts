import type { LlmAdapter } from './LlmAdapter';
import type { RewriteStyle } from '../core/types';

export class OpenAILlmAdapter implements LlmAdapter {
  private readonly apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  async rewrite(text: string, style: RewriteStyle): Promise<string> {
    // Minimal, generic implementation; not exercised in tests.
    const styleInstruction =
      style === 'pirate'
        ? 'Rewrite the text in a playful pirate voice.'
        : style === 'haiku'
          ? 'Rewrite the text as a short haiku in English.'
          : 'Rewrite the text in a clear, formal tone.';

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          {
            role: 'system',
            content: styleInstruction,
          },
          {
            role: 'user',
            content: text,
          },
        ],
      }),
    });

    if (!response.ok) {
      throw new Error(`OpenAI API error: ${response.status}`);
    }

    const data = (await response.json()) as {
      choices: { message: { content: string } }[];
    };

    return data.choices[0]?.message?.content ?? text;
  }
}


