import {genkit} from 'genkit';
import {googleAI, gemini} from '@genkit-ai/googleai';
import {config} from 'dotenv';

config({path: '.env.local'});

export const selectedModelId = process.env.GEMINI_MODEL || 'gemini-1.0-pro';
const apiKey = process.env.GOOGLE_GENAI_API_KEY || process.env.GOOGLE_API_KEY || process.env.GEMINI_API_KEY;
// eslint-disable-next-line no-console
console.log('[Genkit] Using Gemini model:', selectedModelId);

export const ai = genkit({
  plugins: [googleAI({apiKey})],
  model: gemini(selectedModelId),
});
