'use server';

/**
 * @fileOverview Personalized Career Roadmap AI agent.
 *
 * - personalizedCareerRoadmap - A function that generates personalized career roadmaps.
 * - PersonalizedCareerRoadmapInput - The input type for the personalizedCareerRoadmap function.
 * - PersonalizedCareerRoadmapOutput - The return type for the personalizedCareerRoadmap function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedCareerRoadmapInputSchema = z.object({
  academicBackground: z
    .string()
    .describe('The student’s academic background.'),
  interests: z.string().describe('The student’s interests.'),
  personalityTraits: z.string().describe('The student’s personality traits.'),
  mistakes: z.string().describe('Common mistakes the student makes.'),
  targetedJobRoles: z.string().describe('The job roles the student is targeting.'),
  currentSkills: z.string().describe('The skills the student currently possesses.'),
});
export type PersonalizedCareerRoadmapInput = z.infer<
  typeof PersonalizedCareerRoadmapInputSchema
>;

const CareerPathSchema = z.object({
  path: z.string().describe('Recommended career path.'),
  reasoning: z.string().describe('Reasoning for recommending this path.'),
  skillGapAnalysis: z.string().describe('Skill gap analysis for this path.'),
  learningRoadmap: z.string().describe('Learning roadmap for this path.'),
  suggestedProjects: z.string().describe('Suggested projects for this path.'),
  salaryDemandInsights: z
    .string()
    .describe('Salary and demand insights for this path.'),
});

const PersonalizedCareerRoadmapOutputSchema = z.object({
  careerPaths: z.array(CareerPathSchema).describe('List of career paths.'),
});

export type PersonalizedCareerRoadmapOutput = z.infer<
  typeof PersonalizedCareerRoadmapOutputSchema
>;

export async function personalizedCareerRoadmap(
  input: PersonalizedCareerRoadmapInput
): Promise<PersonalizedCareerRoadmapOutput> {
  return personalizedCareerRoadmapFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedCareerRoadmapPrompt',
  input: {schema: PersonalizedCareerRoadmapInputSchema},
  output: {schema: PersonalizedCareerRoadmapOutputSchema},
  prompt: `You are an AI career advisor. Generate 3-5 personalized career paths based on the student’s profile, including reasoning, skill gap analysis, learning roadmap, suggested projects, and salary/demand insights.

Student Profile:
Academic Background: {{{academicBackground}}}
Interests: {{{interests}}}
Personality Traits: {{{personalityTraits}}}
Current Skills: {{{currentSkills}}}
Mistakes: {{{mistakes}}}
Targeted Job Roles: {{{targetedJobRoles}}}`,
});

const personalizedCareerRoadmapFlow = ai.defineFlow(
  {
    name: 'personalizedCareerRoadmapFlow',
    inputSchema: PersonalizedCareerRoadmapInputSchema,
    outputSchema: PersonalizedCareerRoadmapOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
