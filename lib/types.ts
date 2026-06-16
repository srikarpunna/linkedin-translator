export type TranslationDirection = 'to-linkedin' | 'to-real' | 'generate-post';

export type CringeLabel =
  | 'Refreshingly Human'
  | 'Mildly Corporate'
  | 'Peak Middle Manager'
  | 'Chief Synergy Officer'
  | 'CEO of Buzzwords';

export type BuzzwordCategory =
  | 'humble-brag'
  | 'empty-modifier'
  | 'corporate-jargon'
  | 'fake-action'
  | 'linkedin-cliche';

export interface TranslationResult {
  translation?: string;
  post?: string;
  cringeScore: number;
  cringeLabel: CringeLabel;
  buzzwordsFound: string[];
  persona?: string;
  mundaneEvent?: string;
}

export interface TranslateRequest {
  text: string;
  direction: TranslationDirection;
  persona?: string;
}

export interface Persona {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export interface ExampleTranslation {
  real: string;
  linkedin: string;
}
