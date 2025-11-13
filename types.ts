
export type Page = 'home' | 'chat' | 'tools';
export type Tool = 'research' | 'image' | 'web_search';

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  image?: string; // base64 image
  file?: { name: string; type: string };
  sources?: GroundingSource[];
}

export interface ChatSession {
  id: string;
  title: string;
  messages: ChatMessage[];
  avatarId?: string;
}

export interface GroundingSource {
    uri: string;
    title: string;
}

export interface Avatar {
  id: string;
  name: string;
  title: string;
  description: string;
  expertise: string;
  color: string;
  gradient: string;
  systemPrompt: string;
}
