'use server';

import { personalizedCareerRoadmap } from '@/ai/flows/personalized-career-roadmap';
import { generateMistakeGuidance } from '@/ai/flows/mistake-aware-guidance';
import { simulateCareerPath } from '@/ai/flows/ai-career-simulator';
import type { OnboardingData, SimulationInput } from '@/lib/types';

export async function getPersonalizedRecommendations(data: OnboardingData) {
  try {
    const [roadmapResult, guidanceResult] = await Promise.all([
      personalizedCareerRoadmap(data),
      generateMistakeGuidance(data),
    ]);

    return {
      success: true,
      data: {
        roadmap: roadmapResult,
        guidance: guidanceResult,
      },
    };
  } catch (error) {
    console.error('Error getting personalized recommendations:', error);
    return {
      success: false,
      error: 'Failed to generate recommendations. Please try again.',
    };
  }
}

export async function getCareerSimulation(
  simulationInput: SimulationInput,
  studentProfile: OnboardingData
) {
  try {
    const studentProfileString = `
      Academic Background: ${studentProfile.academicBackground}
      Interests: ${studentProfile.interests}
      Personality Traits: ${studentProfile.personalityTraits}
      Mistakes: ${studentProfile.mistakes}
    `;

    const result = await simulateCareerPath({
      ...simulationInput,
      studentProfile: studentProfileString,
    });

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('Error getting career simulation:', error);
    return {
      success: false,
      error: 'Failed to generate simulation. Please try again.',
    };
  }
}
