// Quiz types
export interface QuizAnswers {
  mainConcern: string;
  symptoms: string[];
  energyLevel: string;
  skinCondition: string;
  waterIntake: string;
  junkFood: string;
  previousAttempts: string[];
  sex: string;
  ageRange: string;
}

// Report types
export interface ReportScores {
  microbiome: number;
  enzymes: number;
  toxicLoad: number;
  hydration: number;
  immuneLoad: number;
}

export interface ReportStep {
  step: number;
  title: string;
  description: string;
  products: string[];
}

export interface AIReport {
  overallScore: number;
  scores: ReportScores;
  reportText: string;
  shortReportText: string;
  steps: ReportStep[];
  recommendedProducts: string[];
  relatedLessons: string[];
  avatarType: string;
}

// Database types
export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  full_description: string;
  price_club: number;
  price_retail: number;
  image_url: string;
  category: 'hydration' | 'detox' | 'nutrition' | 'protection';
  step: number;
  shop_path: string;
  keywords: string[];
  for_avatars: string[];
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface Lesson {
  id: string;
  title: string;
  description: string;
  video_url: string;
  thumbnail_url: string;
  duration_min: number;
  sort_order: number;
  related_products: string[];
  for_avatars: string[];
  is_active: boolean;
  created_at: string;
}

export interface Lead {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  email: string;
  birth_date: string;
  quiz_answers: QuizAnswers;
  avatar_type: string;
  overall_score: number;
  report_id: string;
  ref_id: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  consultation_requested: boolean;
  preferred_messenger: string;
}

export interface Report {
  id: string;
  created_at: string;
  lead_id: string | null;
  quiz_answers: QuizAnswers;
  ai_response: AIReport;
  model: string;
}

export interface ChatMessage {
  id: string;
  created_at: string;
  lead_id: string;
  role: 'user' | 'assistant';
  content: string;
  products_mentioned: string[];
}

export interface Distributor {
  id: string;
  name: string;
  ref_id: string;
  coral_ref_code: string;
  is_active: boolean;
  created_at: string;
}

export interface Settings {
  key: string;
  value: unknown;
}
