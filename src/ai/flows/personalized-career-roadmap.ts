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
import {chatCompletion} from '@/ai/openrouter';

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

const buildMessages = (input: PersonalizedCareerRoadmapInput) => {
  const system =
    'You are an AI career advisor. Respond with ONLY raw JSON matching this shape: {"careerPaths":[{"path":"string","reasoning":"string","skillGapAnalysis":"string","learningRoadmap":"string","suggestedProjects":"string","salaryDemandInsights":"string"}]}';
  const user = `Generate 3-5 personalized career paths based on this student profile, including reasoning, skill gap analysis, learning roadmap, suggested projects, and salary/demand insights.\n\nAcademic Background: ${input.academicBackground}\nInterests: ${input.interests}\nPersonality Traits: ${input.personalityTraits}\nCurrent Skills: ${input.currentSkills}\nMistakes: ${input.mistakes}\nTargeted Job Roles: ${input.targetedJobRoles}`;
  return [
    {role: 'system' as const, content: system},
    {role: 'user' as const, content: user},
  ];
};

const personalizedCareerRoadmapFlow = ai.defineFlow(
  {
    name: 'personalizedCareerRoadmapFlow',
    inputSchema: PersonalizedCareerRoadmapInputSchema,
    outputSchema: PersonalizedCareerRoadmapOutputSchema,
  },
  async input => {
    const messages = buildMessages(input);
    const text = await chatCompletion(messages);
    try {
      const parsed = JSON.parse(text) as PersonalizedCareerRoadmapOutput;
      return parsed;
    } catch {
      const match = text.match(/\{[\s\S]*\}/);
      if (match) {
        const parsed = JSON.parse(match[0]) as PersonalizedCareerRoadmapOutput;
        return parsed;
      }
      throw new Error('Failed to parse JSON from OpenRouter response');
    }
  }
);
