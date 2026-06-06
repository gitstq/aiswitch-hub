import { AIProvider, SmartRoutingConfig, RoutingRule } from '../types';
import { BUILTIN_PROVIDERS } from './providers';
import { ConfigManager } from './config';

export class SmartRouter {
  private config: ConfigManager;

  constructor(config: ConfigManager) {
    this.config = config;
  }

  public route(task: string): AIProvider | null {
    const routing = this.config.getSmartRouting();
    if (!routing.enabled) {
      // 即使未启用，也返回匹配结果用于测试
      return this.matchTask(task, routing);
    }

    return this.matchTask(task, routing);
  }

  private matchTask(task: string, routing: SmartRoutingConfig): AIProvider | null {
    // 按优先级排序规则
    const sortedRules = [...routing.rules]
      .filter(r => r.enabled)
      .sort((a, b) => a.priority - b.priority);

    for (const rule of sortedRules) {
      try {
        const regex = new RegExp(rule.pattern, 'i');
        if (regex.test(task)) {
          const provider = BUILTIN_PROVIDERS.find(p => p.alias === rule.provider);
          if (provider) {
            return provider;
          }
        }
      } catch (e) {
        // 忽略无效正则
        continue;
      }
    }

    return null;
  }

  public getRoutingRules(): RoutingRule[] {
    return this.config.getSmartRouting().rules;
  }

  public addRule(rule: RoutingRule): void {
    const routing = this.config.getSmartRouting();
    routing.rules.push(rule);
    this.config.updateSmartRouting(routing);
  }

  public removeRule(ruleId: string): void {
    const routing = this.config.getSmartRouting();
    routing.rules = routing.rules.filter(r => r.id !== ruleId);
    this.config.updateSmartRouting(routing);
  }
}
