export interface CandidateProfile {
  fullName: string;
  college: string;
  shift: string;
  period: string;
  email: string;
  phone: string;
  whatsapp: string;
  address: string;
  resumeType: 'file' | 'link';
  resumeFile: File | null;
  resumeLink: string;
  portfolioType: 'file' | 'link';
  portfolioFile: File | null;
  portfolioLink: string;
}

export interface TechnicalAnswers {
  [key: string]: string | string[];
}

export interface DiscAnswers {
  [key: string]: string;
}

export interface AppState {
  step: number;
  profile: CandidateProfile;
  technical: TechnicalAnswers;
  disc: DiscAnswers;
  isSubmitting: boolean;
  submissionId: string | null;
}

export enum QuestionType {
  RADIO = 'radio',
  CHECKBOX = 'checkbox',
  TEXT = 'text',
  SCALE = 'scale'
}

export interface QuestionOption {
  label: string;
  value: string;
}

export interface Question {
  id: string;
  text: string;
  type: QuestionType;
  options?: QuestionOption[];
  maxSelections?: number;
  conditionalOn?: {
    questionId: string;
    value: string;
  };
}

export interface QuestionBlock {
  title: string;
  questions: Question[];
}