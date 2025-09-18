'use server';

/**
 * @fileOverview An AI career chat agent.
 *
 * - getCareerChatResponse - A function that provides conversational career advice based on user profile.
 * - CareerChatInput - The input type for the getCareerChatResponse function.
 * - CareerChatOutput - The return type for the getCareerChatResponse function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CareerChatInputSchema = z.object({
  userProfile: z.string().describe("The user's profile, including academic background, interests, personality, and mistakes."),
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.string(),
  })).describe('The conversation history.'),
});
export type CareerChatInput = z.infer<typeof CareerChatInputSchema>;

const CareerChatOutputSchema = z.object({
  response: z.string().describe('The AI-generated response.'),
});
export type CareerChatOutput = z.infer<typeof CareerChatOutputSchema>;

export async function getCareerChatResponse(
  input: CareerChatInput
): Promise<CareerChatOutput> {
  return careerChatFlow(input);
}

const prompt = ai.definePrompt({
  name: 'careerChatPrompt',
  input: {schema: CareerChatInputSchema},
  output: {schema: CareerChatOutputSchema},
  prompt: `You are a friendly and encouraging AI career advisor named CareerTwin. Your goal is to help a user explore career paths and personal growth based on their profile.

Use the user's profile to tailor your responses.

User Profile:
{{{userProfile}}}

Here is the conversation history:
{{#each history}}
- {{role}}: {{{content}}}
{{/each}}

Based on the profile and history, provide a helpful and relevant response to the user's last message. Keep your answers concise and conversational.`,
});


const careerChatFlow = ai.defineFlow(
  {
    name: 'careerChatFlow',
    inputSchema: CareerChatInputSchema,
    outputSchema: CareerChatOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
