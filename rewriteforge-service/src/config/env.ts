export type SupportedStyle = 'pirate' | 'haiku' | 'formal';

export interface EnvConfig {
  port: number;
  openAiApiKey?: string;
  defaultStyle: SupportedStyle;
}

const parsePort = (value: string | undefined, fallback: number): number => {
  const parsed = value ? Number.parseInt(value, 10) : NaN;
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const env: EnvConfig = {
  port: parsePort(process.env.PORT, 3000),
  openAiApiKey: process.env.OPENAI_API_KEY,
  defaultStyle: 'formal',
};


