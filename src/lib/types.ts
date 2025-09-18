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


export type OnboardingData = PersonalizedCareerRoadmapInput;

export type RoadmapResult = PersonalizedCareerRoadmapOutput;

export type GuidanceResult = MistakeAwareGuidanceOutput;

export type SimulationResult = SimulateCareerPathOutput;

export type SimulationInput = Omit<SimulateCareerPathInput, 'studentProfile'>;
