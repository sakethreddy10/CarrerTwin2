'use server';

/**
 * @fileOverview Generates a supportive guide for parents based on their child's career roadmap.
 *
 * - generateParentalGuide - A function that creates a personalized guide for parents.
 * - ParentalGuideInput - The input type for the generateParentalGuide function.
 * - ParentalGuideOutput - The return type for the generateParentalGuide function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ParentalGuideInputSchema = z.object({
  studentProfile: z.string().describe("The student's profile, including academic background, interests, personality, and mistakes."),
  primaryCareerPath: z.object({
      path: z.string(),
      reasoning: z.string(),
      skillGapAnalysis: z.string(),
      learningRoadmap: z.string(),
    })
    .describe("The primary career path recommended for the student."),
});
export type ParentalGuideInput = z.infer<typeof ParentalGuideInputSchema>;

const ParentalGuideOutputSchema = z.object({
  careerOverview: z.string().describe("A brief, easy-to-understand overview of the child's recommended career path, including its prospects."),
  whyItFits: z.string().describe("An explanation of why this career path is a good fit for the child, based on their profile."),
  supportStrategies: z.string().describe("Actionable ways the parent can support their child's skill development and journey."),
  communicationTips: z.string().describe("Tips for parents on how to have a constructive and supportive conversation with their child about their career."),
});
export type ParentalGuideOutput = z.infer<typeof ParentalGuideOutputSchema>;

export async function generateParentalGuide(
  input: ParentalGuideInput
): Promise<ParentalGuideOutput> {
  return parentalGuideFlow(input);
}

const prompt = ai.definePrompt({
  name: 'parentalGuidePrompt',
  input: {schema: ParentalGuideInputSchema},
  output: {schema: ParentalGuideOutputSchema},
  prompt: `You are an expert career counselor who specializes in helping parents understand and support their children's career choices.

A student has received a primary career recommendation. Based on the student's profile and the recommended path, generate a guide for their parents. The tone should be supportive, encouraging, and informative, avoiding jargon.

Student Profile:
{{{studentProfile}}}

Primary Recommended Career Path:
- Path: {{{primaryCareerPath.path}}}
- Reasoning for Recommendation: {{{primaryCareerPath.reasoning}}}
- Skill Gaps Identified: {{{primaryCareerPath.skillGapAnalysis}}}
- Learning Roadmap: {{{primaryCareerPath.learningRoadmap}}}

Generate a guide that includes:
1.  **Career Overview**: A simple, clear overview of what a professional in this field does and the future outlook for this career.
2.  **Why It's a Good Fit**: Explain in simple terms why this path aligns with their child's interests, personality, and background.
3.  **How You Can Help**: Provide concrete, actionable steps the parent can take to support their child. Examples: "Encourage them to work on a small project like..." or "You could explore free online resources together from sites like..."
4.  **Conversation Starters**: Suggest gentle and open-ended ways for the parent to talk to their child about this path, like "I'd love to understand more about what excites you in [career path]..."

Your goal is to empower the parent to be a positive force in their child's career journey.`,
});

const parentalGuideFlow = ai.defineFlow(
  {
    name: 'parentalGuideFlow',
    inputSchema: ParentalGuideInputSchema,
    outputSchema: ParentalGuideOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
