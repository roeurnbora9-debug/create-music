
export interface SunoPrompt {
  id: string;
  title: string;
  genre: string;
  mood: string;
  description: string;
  fullPrompt: string;
}

export interface GenerationResponse {
  prompts: SunoPrompt[];
}
