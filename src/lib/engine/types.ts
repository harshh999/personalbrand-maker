export type Style = 'Analytical' | 'Bold' | 'Founder' | 'Minimal';

export interface UserInput {
  name: string;
  role: string;
  skills: string; // comma-separated
  audience: string;
  style: Style;
}

export interface BrandPlaybook {
  positioning: string;
  contentStrategy: ContentPillar[];
  postIdeas: string[];
  brandVoice: BrandVoice;
  roast: Roast;
}

export interface ContentPillar {
  topic: string;
  angle: string;
  exampleIdea: string;
}

export interface BrandVoice {
  tone: string;
  rules: string[];
}

export interface Roast {
  critique: string;
  suggestion: string;
}
