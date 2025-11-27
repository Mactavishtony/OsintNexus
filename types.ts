export type NodeType = 'category' | 'tool';

export interface OsintNode {
  id: string;
  name: string;
  type: NodeType;
  url?: string;
  description?: string;
  children?: OsintNode[];
  icon?: string; // Icon name from Lucide
}

export interface Breadcrumb {
  id: string;
  name: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}