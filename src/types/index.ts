export interface User {
  id: string;
  name: string;
  email: string;
}

export interface PricingTier {
  name: string;
  price: string;
  features: string[];
}

export interface ToolUpdate {
  date: string;
  version: string;
  type: 'feature' | 'improvement' | 'deprecation';
  note: string;
}

export interface Tool {
  id: string;
  name: string;
  company: string;
  website: string;
  category: string;
  tags: string[];
  shortDescription: string;
  fullDescription: string;
  features: string[];
  pricingModel: 'Free' | 'Freemium' | 'Paid' | 'Enterprise';
  pricingTiers: PricingTier[];
  updates: ToolUpdate[];
  popularity: number;
  isNew: boolean;
  aiSummary?: string;
  lastUpdated: string;
  addedDate: string;
  isFavorited?: boolean;
}

export interface ToolsResponse {
  tools: Tool[];
  total: number;
  page: number;
  totalPages: number;
}

export interface MonitorLog {
  id: string;
  event: string;
  description: string;
  toolName?: string;
  createdAt: string;
}
