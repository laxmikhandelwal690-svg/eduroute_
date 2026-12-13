export function schoolCompletion(options: {
  system: string;
  user: string;
  signal?: AbortSignal;
  json?: boolean;
  maxTokens?: number;
  temperature?: number;
}): Promise<string>;
