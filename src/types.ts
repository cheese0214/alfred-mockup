
export type TaskStatus = 'pending' | 'running' | 'completed';

export interface Task {
  id: string;
  title: string;
  status: TaskStatus;
  description: string;
}

export interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  size?: string;
  status?: 'new' | 'modified' | 'original';
  children?: FileItem[];
}

export interface Skill {
  id: string;
  name: string;
  description: string;
  isPersonal: boolean;
  status?: 'review' | 'updated';
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}
