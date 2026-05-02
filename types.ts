export type AgentMode = 'Balanced' | 'Planning' | 'Research' | 'Writing' | 'Business' | 'Execution' | 'Strategy';

export interface SessionMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: string;
}

export interface Session {
  id: string;
  title: string;
  mode: AgentMode;
  status: 'active' | 'completed';
  updatedAt: string;
  messages: SessionMessage[];
}

export interface TaskItem {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High';
  status: 'Active' | 'Waiting' | 'Completed' | 'Archived';
  dueDate?: string;
  source: 'Workspace' | 'Manual' | 'Memory';
  linkedSessionId?: string;
}

export interface MemoryItem {
  id: string;
  title: string;
  type: 'Insight' | 'Note' | 'File' | 'Fact' | 'Template';
  content: string;
  tags: string[];
  linkedSessionId?: string;
  updatedAt: string;
}

export interface BillingState {
  plan: 'Free' | 'Pro' | 'Business';
  usage: number;
  limit: number;
  renewsAt: string;
}

export interface ProfileState {
  name: string;
  email: string;
  title: string;
  language: string;
  timezone: string;
  tone: string;
  defaultMode: AgentMode;
}
