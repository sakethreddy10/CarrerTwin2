'use server';

/**
 * @fileOverview Generates personalized, actionable guidance based on a student's identified mistakes.
 *
 * - generateMistakeGuidance - A function that takes a student's described mistakes and returns tailored advice.
 * - MistakeAwareGuidanceInput - The input type for the generateMistakeGuidance function.
 * - MistakeAwareGuidanceOutput - The return type for the generateMistakeGuidance function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import {chatCompletion} from '@/ai/openrouter';

const MistakeAwareGuidanceInputSchema = z.object({
  mistakes: z
    .string()
    .describe(
      'A description of the student’s common mistakes and weaknesses (e.g., procrastination, lack of confidence, poor consistency).'
    ),
  academicBackground: z
    .string()
    .describe('A description of the student’s academic background.'),
  interests: z
    .string()
    .describe('A description of the student’s interests.'),
  personalityTraits: z
    .string()
    .describe('A description of the student’s personality traits.'),
  currentSkills: z.string().describe('The skills the student currently possesses.'),
  targetedJobRoles: z.string().describe('The job roles the student is targeting.'),
});
export type MistakeAwareGuidanceInput = z.infer<
  typeof MistakeAwareGuidanceInputSchema
>;

const MistakeAwareGuidanceOutputSchema = z.object({
  guidance: z.array(
    z.object({
      mistake: z.string().describe('The specific mistake being addressed.'),
      actionableGuidance: z
        .string()
        .describe(
          'Specific and actionable guidance to address the identified mistake.'
        ),
    })
  ).describe('An array of mistake and guidance pairs.')
});
export type MistakeAwareGuidanceOutput = z.infer<
  typeof MistakeAwareGuidanceOutputSchema
>;

export async function generateMistakeGuidance(
  input: MistakeAwareGuidanceInput
): Promise<MistakeAwareGuidanceOutput> {
  return mistakeAwareGuidanceFlow(input);
}

const buildMessages = (input: MistakeAwareGuidanceInput) => {
  const system =
    'You are a career counselor. Respond with ONLY raw JSON matching this shape: {"guidance":[{"mistake":"string","actionableGuidance":"string"}]}';
  const user = `Provide personalized actionable guidance based on the student's weaknesses and profile.\n\nStudent Background: ${input.academicBackground}\nStudent Interests: ${input.interests}\nStudent Personality: ${input.personalityTraits}\nCurrent Skills: ${input.currentSkills}\nStudent Mistakes: ${input.mistakes}`;
  return [
    {role: 'system' as const, content: system},
    {role: 'user' as const, content: user},
  ];
};

const mistakeAwareGuidanceFlow = ai.defineFlow(
  {
    name: 'mistakeAwareGuidanceFlow',
    inputSchema: MistakeAwareGuidanceInputSchema,
    outputSchema: MistakeAwareGuidanceOutputSchema,
  },
  async (input: MistakeAwareGuidanceInput) => {
    const messages = buildMessages(input);
    const text = await chatCompletion(messages);
    try {
      const parsed = JSON.parse(text) as MistakeAwareGuidanceOutput;
      return parsed;
    } catch {
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        const parsed = JSON.parse(match[0]) as MistakeAwareGuidanceOutput;
        return parsed;
      }
      throw new Error('Failed to parse JSON from OpenRouter response');
    }
  }
);
