
export enum AgentRole {
  GENERAL = '全能助理',
  RESEARCHER = '網路搜尋專家',
  CODER = '軟體工程師',
  SYSTEM_ENGINEER = '系統工程師',
  NETWORK_ENGINEER = '網路工程師'
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  thinking?: string;
  groundingLinks?: Array<{ title: string; uri: string }>;
  toolCalls?: Array<{ name: string; args: any }>;
}

export interface AgentProfile {
  id: string;
  role: AgentRole;
  description: string;
  icon: string;
  systemInstruction: string;
  model: string;
}

export interface AppState {
  currentAgent: AgentProfile;
  messages: Message[];
  isThinking: boolean;
  status: 'idle' | 'reasoning' | 'searching' | 'finalizing';
}
