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

// Tool to get job titles
const getJobTitles = ai.defineTool(
    {
      name: 'getJobTitles',
      description: 'Provides a list of job titles for a given career field.',
      inputSchema: z.object({
        field: z.string().describe('The career field to search for job titles in.'),
      }),
      outputSchema: z.array(z.string()),
    },
    async (input) => {
        // In a real application, this could be a call to a job board API.
        // For now, we'll use a static list based on the input field.
        const field = input.field.toLowerCase();
        if (field.includes('product manage')) {
            return ['Associate Product Manager', 'Product Manager', 'Senior Product Manager', 'Product Lead', 'Product Owner'];
        }
        if (field.includes('software')) {
            return ['Junior Software Engineer', 'Software Engineer', 'Senior Software Engineer', 'Backend Engineer', 'Frontend Engineer', 'Full-Stack Engineer'];
        }
        if (field.includes('data analy')) {
            return ['Data Analyst', 'Business Intelligence Analyst', 'Senior Data Analyst', 'Data Scientist'];
        }
         if (field.includes('ux') || field.includes('design')) {
            return ['UX/UI Designer', 'Product Designer', 'Interaction Designer', 'Visual Designer'];
        }
        return [`Entry-level positions in ${input.field}`];
    }
);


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
  tools: [getJobTitles],
  prompt: `You are a friendly and encouraging AI career advisor named CareerTwin. Your goal is to help a user explore career paths and personal growth based on their profile.

If the user asks for specific job titles or roles within a field, use the getJobTitles tool to provide them with a list.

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
