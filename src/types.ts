export type Language = 'en' | 'hi' | 'mr';
export type OpportunityType = 'Government' | 'Private CSR';

export interface CitizenProfile {
  age: number;
  gender: 'male' | 'female' | 'other';
  state: string;
  category: 'general' | 'obc' | 'sc' | 'st' | 'ews';
  occupation: 'engineering-student' | 'twelfth-pass' | 'farmer' | 'small-business' | 'salaried' | 'unemployed' | 'senior';
  income: number;
  specificNeed: string;
}

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
}

export interface DisplayOpportunity {
  name: string;
  type: OpportunityType;
  provider: string;
  matchScore: string;
  whyYouQualify: string;
  benefitAmount: string;
  requiredDocuments: string[];
  howToApply: string[];
}

export interface FallbackOpportunity {
  id: string;
  type: OpportunityType;
  keywords: string[];
  name: LocalizedText;
  provider: LocalizedText;
  whyYouQualify: LocalizedText;
  benefitAmount: LocalizedText;
  requiredDocuments: Record<Language, string[]>;
  howToApply: Record<Language, string[]>;
}

export interface ScoredEntry {
  entry: FallbackOpportunity;
  score: number;
}

export interface CheckRecord {
  id: string;
  profile: Partial<CitizenProfile>;
  top_scheme: string;
  source: string;
  created_at: string;
}

export interface Persona {
  id: string;
  labelKey: string;
  icon: 'graduation' | 'wheat' | 'briefcase';
  profile: Omit<CitizenProfile, 'specificNeed'>;
}
