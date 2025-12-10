import type { SupportedStyle } from '../config/env';

export type RewriteStyle = SupportedStyle;

export interface RewriteRequest {
  text: string;
  style: RewriteStyle;
}

export interface RewriteResult {
  original: string;
  rewritten: string;
  style: RewriteStyle;
}

export class ValidationError extends Error {
  public readonly statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = 'ValidationError';
    this.statusCode = statusCode;
  }
}


