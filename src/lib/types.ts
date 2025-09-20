import type {
  PersonalizedCareerRoadmapOutput,
  PersonalizedCareerRoadmapInput,
} from '@/ai/flows/personalized-career-roadmap';
import type {
  MistakeAwareGuidanceOutput,
  MistakeAwareGuidanceInput,
} from '@/ai/flows/mistake-aware-guidance';
import type { 
  SimulateCareerPathInput,
  SimulateCareerPathOutput 
} from '@/ai/flows/ai-career-simulator';
import type { ParentalGuideOutput } from '@/ai/flows/parental-support-guide';


export type OnboardingData = PersonalizedCareerRoadmapInput;

export type RoadmapResult = PersonalizedCareerRoadmapOutput;

export type GuidanceResult = MistakeAwareGuidanceOutput;

export type SimulationResult = SimulateCareerPathOutput;

export type SimulationInput = Omit<SimulateCareerPathInput, 'studentProfile'>;

export type ParentalGuideResult = ParentalGuideOutput;

// This can be inferred from the schema in personalized-career-roadmap.ts but defining it here for clarity
export type CareerPath = {
  path: string;
  reasoning: string;
  skillGapAnalysis: string;
  learningRoadmap: string;
  suggestedProjects: string;
  salaryDemandInsights: string;
};
