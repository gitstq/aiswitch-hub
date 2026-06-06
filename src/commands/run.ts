import { spawn } from 'child_process';
import chalk from 'chalk';
import { BUILTIN_PROVIDERS } from '../core/providers';
import { ConfigManager } from '../core/config';
import { SmartRouter } from '../core/router';
import { CostTracker } from '../core/cost-tracker';

export async function runCommand(
  config: ConfigManager,
  args: string[],
  options: { provider?: string; task?: string }
): Promise<void> {
  let targetAlias = options.provider || config.getDefaultProvider();

  // 如果提供了任务描述，尝试智能路由
  if (options.task && !options.provider) {
    const router = new SmartRouter(config);
    const routed = router.route(options.task);
    if (routed) {
      console.log(chalk.blue(`🧠 智能路由: 使用 ${routed.name} 处理此任务`));
      targetAlias = routed.alias;
    }
  }

  // 解析快捷别名
  targetAlias = config.getAlias(targetAlias) || targetAlias;

  const provider = BUILTIN_PROVIDERS.find(p => p.alias === targetAlias);
  if (!provider) {
    console.error(chalk.red(`❌ 未知的AI工具: ${targetAlias}`));
    process.exit(1);
  }

  const providerConfig = config.getProviderConfig(targetAlias);
  if (!providerConfig?.enabled) {
    console.error(chalk.yellow(`⚠️ ${provider.name} 未启用或未配置`));
    console.log(chalk.dim(`运行: aiswitch config ${targetAlias} 进行配置`));
    process.exit(1);
  }

  // 设置环境变量
  const env = { ...process.env };
  if (providerConfig.apiKey && provider.apiKeyEnv) {
    env[provider.apiKeyEnv] = providerConfig.apiKey;
  }

  console.log(chalk.dim(`🚀 启动 ${provider.name}...`));

  // 执行命令
  const child = spawn(provider.command, args, {
    stdio: 'inherit',
    env,
    shell: true
  });

  child.on('exit', (code) => {
    // 记录使用情况 (简化估算)
    const tracker = new CostTracker(config);
    tracker.recordUsage(provider.alias, providerConfig.defaultModel || provider.defaultModel, 1000, args.join(' '));
    process.exit(code || 0);
  });
}
