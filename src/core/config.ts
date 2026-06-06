import * as fs from 'fs-extra';
import * as path from 'path';
import * as os from 'os';
import { UserConfig, ProviderConfig, CostTrackingConfig, SmartRoutingConfig } from '../types';

const CONFIG_DIR = path.join(os.homedir(), '.aiswitch');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

const DEFAULT_CONFIG: UserConfig = {
  defaultProvider: 'claude',
  providers: {},
  aliases: {
    'c': 'claude',
    'g': 'gemini',
    'o': 'codex',
    'a': 'aider',
    'l': 'ollama'
  },
  costTracking: {
    enabled: true,
    monthlyBudget: 100,
    alertThreshold: 80,
    history: []
  },
  smartRouting: {
    enabled: false,
    rules: [
      {
        id: 'code-task',
        name: '代码生成任务',
        pattern: 'code|program|function|bug|fix|refactor',
        provider: 'codex',
        priority: 1,
        enabled: true
      },
      {
        id: 'chat-task',
        name: '对话聊天任务',
        pattern: 'chat|talk|explain|help|question',
        provider: 'claude',
        priority: 2,
        enabled: true
      },
      {
        id: 'fast-task',
        name: '快速简单任务',
        pattern: 'quick|simple|short|summary',
        provider: 'gemini',
        priority: 3,
        enabled: true
      }
    ]
  }
};

export class ConfigManager {
  private config: UserConfig;

  constructor() {
    this.config = this.loadConfig();
  }

  private loadConfig(): UserConfig {
    try {
      if (fs.existsSync(CONFIG_FILE)) {
        const data = fs.readFileSync(CONFIG_FILE, 'utf-8');
        return { ...DEFAULT_CONFIG, ...JSON.parse(data) };
      }
    } catch (error) {
      console.warn('⚠️ 配置文件读取失败，使用默认配置');
    }
    return { ...DEFAULT_CONFIG };
  }

  public saveConfig(): void {
    fs.ensureDirSync(CONFIG_DIR);
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(this.config, null, 2));
  }

  public getConfig(): UserConfig {
    return this.config;
  }

  public getProviderConfig(alias: string): ProviderConfig | undefined {
    return this.config.providers[alias];
  }

  public setProviderConfig(alias: string, providerConfig: ProviderConfig): void {
    this.config.providers[alias] = providerConfig;
    this.saveConfig();
  }

  public getDefaultProvider(): string {
    return this.config.defaultProvider;
  }

  public setDefaultProvider(alias: string): void {
    this.config.defaultProvider = alias;
    this.saveConfig();
  }

  public getAlias(shortcut: string): string | undefined {
    return this.config.aliases[shortcut];
  }

  public addAlias(shortcut: string, alias: string): void {
    this.config.aliases[shortcut] = alias;
    this.saveConfig();
  }

  public getCostTracking(): CostTrackingConfig {
    return this.config.costTracking;
  }

  public getSmartRouting(): SmartRoutingConfig {
    return this.config.smartRouting;
  }

  public updateSmartRouting(config: SmartRoutingConfig): void {
    this.config.smartRouting = config;
    this.saveConfig();
  }

  public addCostRecord(record: any): void {
    if (!this.config.costTracking.enabled) return;
    this.config.costTracking.history.push(record);
    // 只保留最近1000条记录
    if (this.config.costTracking.history.length > 1000) {
      this.config.costTracking.history = this.config.costTracking.history.slice(-1000);
    }
    this.saveConfig();
  }

  public reset(): void {
    this.config = { ...DEFAULT_CONFIG };
    this.saveConfig();
  }
}
