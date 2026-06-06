import chalk from 'chalk';
import { BUILTIN_PROVIDERS } from '../core/providers';
import { ConfigManager } from '../core/config';

export function useCommand(config: ConfigManager, alias: string): void {
  // 检查是否是快捷别名
  const resolvedAlias = config.getAlias(alias) || alias;

  const provider = BUILTIN_PROVIDERS.find(p => p.alias === resolvedAlias);
  if (!provider) {
    console.error(chalk.red(`❌ 未知的AI工具: ${alias}`));
    console.log(chalk.dim('可用工具:'));
    BUILTIN_PROVIDERS.forEach(p => {
      console.log(chalk.dim(`  - ${p.alias}: ${p.name}`));
    });
    process.exit(1);
  }

  config.setDefaultProvider(resolvedAlias);
  console.log(chalk.green(`✅ 已设置默认AI工具: ${provider.name} (${provider.alias})`));
  console.log(chalk.dim(`   命令: ${provider.command}`));
  console.log(chalk.dim(`   模型: ${provider.defaultModel}`));
}
