export interface AIProvider {
  name: string;
  alias: string;
  command: string;
  description: string;
  configPath: string;
  apiKeyEnv: string;
  supportedModels: string[];
  defaultModel: string;
  costPer1KTokens: number;
  website: string;
  installCommand: string;
}

export interface UserConfig {
  defaultProvider: string;
  providers: Record<string, ProviderConfig>;
  aliases: Record<string, string>;
  costTracking: CostTrackingConfig;
  smartRouting: SmartRoutingConfig;
}

export interface ProviderConfig {
  enabled: boolean;
  apiKey?: string;
  defaultModel?: string;
  customArgs?: string[];
  envVars?: Record<string, string>;
}

export interface CostTrackingConfig {
  enabled: boolean;
  monthlyBudget: number;
  alertThreshold: number;
  history: CostRecord[];
}

export interface CostRecord {
  provider: string;
  model: string;
  tokensUsed: number;
  cost: number;
  timestamp: string;
  task: string;
}

export interface SmartRoutingConfig {
  enabled: boolean;
  rules: RoutingRule[];
}

export interface RoutingRule {
  id: string;
  name: string;
  pattern: string;
  provider: string;
  model?: string;
  priority: number;
  enabled: boolean;
}

export interface UsageStats {
  provider: string;
  totalCalls: number;
  totalTokens: number;
  totalCost: number;
  avgResponseTime: number;
  lastUsed: string;
}
