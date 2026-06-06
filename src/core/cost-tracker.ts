import { ConfigManager } from './config';
import { CostRecord, UsageStats } from '../types';

export class CostTracker {
  private config: ConfigManager;

  constructor(config: ConfigManager) {
    this.config = config;
  }

  public recordUsage(provider: string, model: string, tokensUsed: number, task: string): void {
    const costTracking = this.config.getCostTracking();
    if (!costTracking.enabled) return;

    // 估算成本 (简化计算)
    const cost = (tokensUsed / 1000) * this.getEstimatedCostPer1K(provider, model);

    const record: CostRecord = {
      provider,
      model,
      tokensUsed,
      cost: parseFloat(cost.toFixed(4)),
      timestamp: new Date().toISOString(),
      task
    };

    this.config.addCostRecord(record);

    // 检查预算警告
    this.checkBudgetAlert();
  }

  private getEstimatedCostPer1K(provider: string, model: string): number {
    const costMap: Record<string, number> = {
      'claude': 0.008,
      'gemini': 0.005,
      'codex': 0.015,
      'aider': 0.01,
      'ollama': 0
    };
    return costMap[provider] || 0.01;
  }

  public getMonthlyCost(): number {
    const history = this.config.getCostTracking().history;
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);

    return history
      .filter(r => new Date(r.timestamp) >= monthStart)
      .reduce((sum, r) => sum + r.cost, 0);
  }

  public getUsageStats(): UsageStats[] {
    const history = this.config.getCostTracking().history;
    const statsMap = new Map<string, UsageStats>();

    for (const record of history) {
      const existing = statsMap.get(record.provider);
      if (existing) {
        existing.totalCalls++;
        existing.totalTokens += record.tokensUsed;
        existing.totalCost += record.cost;
        existing.lastUsed = record.timestamp;
      } else {
        statsMap.set(record.provider, {
          provider: record.provider,
          totalCalls: 1,
          totalTokens: record.tokensUsed,
          totalCost: record.cost,
          avgResponseTime: 0,
          lastUsed: record.timestamp
        });
      }
    }

    return Array.from(statsMap.values());
  }

  private checkBudgetAlert(): void {
    const costTracking = this.config.getCostTracking();
    const monthlyCost = this.getMonthlyCost();
    const percentage = (monthlyCost / costTracking.monthlyBudget) * 100;

    if (percentage >= costTracking.alertThreshold) {
      console.warn(`⚠️ 预算警告: 本月已使用 $${monthlyCost.toFixed(2)} (${percentage.toFixed(1)}% / $${costTracking.monthlyBudget})`);
    }
  }

  public getBudgetStatus(): { used: number; total: number; percentage: number } {
    const costTracking = this.config.getCostTracking();
    const used = this.getMonthlyCost();
    return {
      used,
      total: costTracking.monthlyBudget,
      percentage: (used / costTracking.monthlyBudget) * 100
    };
  }
}
