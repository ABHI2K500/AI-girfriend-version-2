export interface CharacterProfile {
  botName: string;
  userName: string;
  personality: string;
  figure: string;
  relation: string;
  scene: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
}