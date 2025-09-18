'use server';

/**
 * @fileOverview An AI career path simulator.
 *
 * - simulateCareerPath - A function that simulates a career path switch and provides potential outcomes, required skills, and risks.
 * - SimulateCareerPathInput - The input type for the simulateCareerPath function.
 * - SimulateCareerPathOutput - The return type for the simulateCareerPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateCareerPathInputSchema = z.object({
  currentCareerPath: z.string().describe('The student\'s current career path.'),
  desiredCareerPath: z.string().describe('The career path the student wants to switch to.'),
  studentProfile: z.string().describe('The student\'s academic background, interests, personality traits, and mistakes.'),
});
export type SimulateCareerPathInput = z.infer<typeof SimulateCareerPathInputSchema>;

const SimulateCareerPathOutputSchema = z.object({
  potentialOutcomes: z.string().describe('Potential outcomes of switching to the desired career path.'),
  requiredSkills: z.string().describe('Skills required to succeed in the desired career path.'),
  risks: z.string().describe('Potential risks and challenges associated with switching career paths.'),
});
export type SimulateCareerPathOutput = z.infer<typeof SimulateCareerPathOutputSchema>;

export async function simulateCareerPath(input: SimulateCareerPathInput): Promise<SimulateCareerPathOutput> {
  return simulateCareerPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateCareerPathPrompt',
  input: {schema: SimulateCareerPathInputSchema},
  output: {schema: SimulateCareerPathOutputSchema},
  prompt: `You are a career advisor. A student wants to switch from their current career path to a new one.  Given the student's profile, current career path, and desired career path, provide potential outcomes, required skills, and risks associated with the switch.

Student Profile: {{{studentProfile}}}
Current Career Path: {{{currentCareerPath}}}
Desired Career Path: {{{desiredCareerPath}}}`,
});

const simulateCareerPathFlow = ai.defineFlow(
  {
    name: 'simulateCareerPathFlow',
    inputSchema: SimulateCareerPathInputSchema,
    outputSchema: SimulateCareerPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
