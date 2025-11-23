export enum SearchStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

// --- University Search Types ---

export interface ProfessorInfo {
  name: string;
  specialty: string;
  bio: string;
  profileUrl: string;
  imageUrl?: string; // Optional image for the professor
}

export interface UniversitySearchResult {
  universityName: string;
  qsRanking: string; // Added QS Ranking
  location: string;
  description: string;
  officialWebsite: string;
  backgroundImageUrl?: string; // For the background
  
  collegeName: string;
  collegeUrl: string;
  professors: ProfessorInfo[];
  
  programName: string;
  programUrl: string;
  curriculumHighlights: string[];
  admissionRequirements: string; // Specific requirements
  applicationDeadline: string;
}

export interface SearchParams {
  country?: string;
  university?: string;
  major?: string; // Bachelor/Master/PhD
}

// --- Recommendation Types ---

export interface StudentProfile {
  intendedRegion?: string; // Optional
  currentSchool?: string;
  highestDegree?: string; // e.g., Bachelor CS
  gpa?: string;
  nationality?: string; // Added
  workExperience?: string; // Added
  age?: string; // Added
  interests?: string;
}

export interface UniversityRecommendation {
  universityName: string;
  qsRanking: string; // Added
  location: string;
  recommendedMajor: string;
  matchReasoning: string;
  admissionProbability: 'High' | 'Medium' | 'Low';
  websiteUrl: string;
}

export interface RecommendationResponse {
  recommendations: UniversityRecommendation[];
  advice: string;
}