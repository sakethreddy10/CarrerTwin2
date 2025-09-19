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

const prompt = ai.definePrompt({
  name: 'mistakeAwareGuidancePrompt',
  input: {schema: MistakeAwareGuidanceInputSchema},
  output: {schema: MistakeAwareGuidanceOutputSchema},
  prompt: `You are a career counselor who provides personalized and actionable guidance to students based on their self-identified mistakes and weaknesses.

  Consider the student's background, interests, and personality when generating the guidance.

  Generate specific and actionable steps the student can take to overcome their weaknesses.

  Student Background: {{{academicBackground}}}
  Student Interests: {{{interests}}}
  Student Personality: {{{personalityTraits}}}
  Current Skills: {{{currentSkills}}}

  Student Mistakes: {{{mistakes}}}

  Provide guidance in the following JSON format:
  {
    "guidance": [
      {
        "mistake": "The specific mistake being addressed",
        "actionableGuidance": "Specific and actionable guidance to address the identified mistake."
      }
    ]
  }
  `,
});

const mistakeAwareGuidanceFlow = ai.defineFlow(
  {
    name: 'mistakeAwareGuidanceFlow',
    inputSchema: MistakeAwareGuidanceInputSchema,
    outputSchema: MistakeAwareGuidanceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
