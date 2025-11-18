export enum Tone {
  Professional = 'احترافي',
  Casual = 'ودي',
  Enthusiastic = 'حماسي',
  Educational = 'تعليمي',
  News = 'إخباري'
}

export enum Length {
  Short = 'قصير (300-500 كلمة)',
  Medium = 'متوسط (600-1000 كلمة)',
  Long = 'طويل (1000+ كلمة)'
}

export interface BlogPost {
  title: string;
  contentHtml: string;
  seoDescription: string;
  tags: string[];
  suggestedImagePrompt: string;
}

export interface FormState {
  topic: string;
  tone: Tone;
  length: Length;
}

export interface GenerateResponse {
  success: boolean;
  data?: BlogPost;
  error?: string;
}