import chalk from 'chalk';
import { BUILTIN_PROVIDERS } from '../core/providers';
import { ConfigManager } from '../core/config';

export function listCommand(config: ConfigManager): void {
  console.log(chalk.bold('\n🤖 AI Switch Hub - 已集成的AI CLI工具\n'));

  const userConfig = config.getConfig();

  BUILTIN_PROVIDERS.forEach((provider, index) => {
    const providerConfig = userConfig.providers[provider.alias];
    const isEnabled = providerConfig?.enabled ?? false;
    const isDefault = userConfig.defaultProvider === provider.alias;

    const status = isEnabled
      ? chalk.green('● 已启用')
      : chalk.gray('○ 未配置');

    const defaultMarker = isDefault ? chalk.yellow(' [默认]') : '';

    console.log(`${index + 1}. ${chalk.bold(provider.name)}${defaultMarker}`);
    console.log(`   别名: ${chalk.cyan(provider.alias)}`);
    console.log(`   描述: ${provider.description}`);
    console.log(`   命令: ${chalk.magenta(provider.command)}`);
    console.log(`   默认模型: ${chalk.blue(provider.defaultModel)}`);
    console.log(`   成本: $${provider.costPer1KTokens}/1K tokens`);
    console.log(`   状态: ${status}`);
    console.log(`   安装: ${chalk.gray(provider.installCommand)}`);
    console.log('');
  });

  console.log(chalk.dim('使用 aiswitch use <alias> 设置默认工具'));
  console.log(chalk.dim('使用 aiswitch config <alias> 配置API密钥\n'));
}
