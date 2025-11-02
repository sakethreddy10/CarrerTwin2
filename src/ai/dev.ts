import { config } from 'dotenv';
config({ path: '.env.local' });

import '@/ai/flows/personalized-career-roadmap.ts';
import '@/ai/flows/ai-career-simulator.ts';
import '@/ai/flows/mistake-aware-guidance.ts';
import '@/ai/flows/career-chat.ts';
import '@/ai/flows/parental-support-guide.ts';
