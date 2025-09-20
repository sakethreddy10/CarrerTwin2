'use server';

import { personalizedCareerRoadmap } from '@/ai/flows/personalized-career-roadmap';
import { generateMistakeGuidance } from '@/ai/flows/mistake-aware-guidance';
import { simulateCareerPath } from '@/ai/flows/ai-career-simulator';
import { getCareerChatResponse as getCareerChatResponseFlow } from '@/ai/flows/career-chat';
import { generateParentalGuide as generateParentalGuideFlow } from '@/ai/flows/parental-support-guide';
import type { OnboardingData, SimulationInput, CareerPath } from '@/lib/types';
import type { Message } from '@/app/(app)/chat/page';

export async function getPersonalizedRecommendations(data: OnboardingData) {
  try {
    const roadmapResult = await personalizedCareerRoadmap(data);
    const guidanceResult = await generateMistakeGuidance(data);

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
      Current Skills: ${studentProfile.currentSkills}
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

export async function getCareerChatResponse(
  history: Message[],
  studentProfile: OnboardingData
) {
  try {
    const studentProfileString = `
      Academic Background: ${studentProfile.academicBackground}
      Interests: ${studentProfile.interests}
      Personality Traits: ${studentProfile.personalityTraits}
      Mistakes: ${studentProfile.mistakes}
      Current Skills: ${studentProfile.currentSkills}
    `;

    const result = await getCareerChatResponseFlow({
      history,
      userProfile: studentProfileString,
    });

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error('Error getting chat response:', error);
    return {
      success: false,
      error: 'Failed to generate response. Please try again.',
    };
  }
}

export async function getParentalGuide(studentProfile: OnboardingData, primaryPath: CareerPath) {
    try {
        const studentProfileString = `
          Academic Background: ${studentProfile.academicBackground}
          Interests: ${studentProfile.interests}
          Personality Traits: ${studentProfile.personalityTraits}
          Mistakes: ${studentProfile.mistakes}
          Current Skills: ${studentProfile.currentSkills}
        `;

        const result = await generateParentalGuideFlow({
            studentProfile: studentProfileString,
            primaryCareerPath: primaryPath,
        });

        return {
            success: true,
            data: result,
        };

    } catch (error) {
        console.error('Error generating parental guide:', error);
        return {
            success: false,
            error: 'Failed to generate the guide. Please try again.',
        };
    }
}
