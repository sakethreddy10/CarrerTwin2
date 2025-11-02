import { config } from 'dotenv';
config({ path: '.env.local' });

export type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string };

const BASE_URL = 'https://openrouter.ai/api/v1';
export const openrouterModel = process.env.OPENROUTER_MODEL || 'google/gemma-2-2b-it:free';
const apiKey = process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_KEY;
const referer = process.env.OPENROUTER_SITE_URL || process.env.SITE_URL || 'http://localhost:9002';
const siteTitle = process.env.OPENROUTER_SITE_NAME || process.env.SITE_NAME || 'CareerTwin Dev';

export async function chatCompletion(messages: ChatMessage[]): Promise<string> {
  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not set');
  }
  const headers: Record<string, string> = {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
    'HTTP-Referer': referer,
    'X-Title': siteTitle as string,
  };
  const configured = process.env.OPENROUTER_MODEL;
  const defaults = [
    'google/gemma-2-2b-it:free',
    'google/gemma-2-9b-it:free',
    'mistralai/mistral-7b-instruct:free',
  ];
  const candidates = configured ? [configured, ...defaults] : defaults;
  const errors: string[] = [];
  for (const model of candidates) {
    // eslint-disable-next-line no-console
    console.log('[OpenRouter] Trying model:', model);
    let res: Response;
    try {
      res = await fetch(`${BASE_URL}/chat/completions`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model,
          messages,
          response_format: { type: 'json_object' },
        }),
      });
    } catch (e: any) {
      // eslint-disable-next-line no-console
      console.error('[OpenRouter] Network error', String(e));
      errors.push(`network:${String(e?.message || e)}`);
      continue;
    }
    if (!res.ok) {
      const txt = await res.text().catch(() => '');
      // eslint-disable-next-line no-console
      console.error('[OpenRouter] HTTP error', res.status, txt?.slice(0, 500));
      errors.push(`http ${res.status}:${txt}`);
      if (res.status === 404) continue;
      if (res.status === 429) continue;
      if (res.status === 400) continue;
      continue;
    }
    const data = await res.json();
    const choice = data?.choices?.[0]?.message?.content;
    if (!choice) {
      errors.push('missing content');
      continue;
    }
    if (Array.isArray(choice)) {
      return choice.map((c: any) => (typeof c === 'string' ? c : c?.text ?? '')).join('\n');
    }
    return choice;
  }
  throw new Error(`OpenRouter exhausted models: ${errors.join(' | ')}`);
}
