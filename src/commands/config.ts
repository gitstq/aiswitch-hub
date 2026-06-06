import chalk from 'chalk';
import * as inquirer from 'inquirer';
import { BUILTIN_PROVIDERS } from '../core/providers';
import { ConfigManager } from '../core/config';

export async function configCommand(config: ConfigManager, alias: string): Promise<void> {
  const provider = BUILTIN_PROVIDERS.find(p => p.alias === alias);
  if (!provider) {
    console.error(chalk.red(`❌ 未知的AI工具: ${alias}`));
    return;
  }

  console.log(chalk.bold(`\n⚙️ 配置 ${provider.name}\n`));

  const questions = [
    {
      type: 'confirm',
      name: 'enabled',
      message: '启用此工具?',
      default: true
    },
    {
      type: 'input',
      name: 'apiKey',
      message: `输入API密钥 (${provider.apiKeyEnv}):`,
      when: (answers: any) => answers.enabled && provider.apiKeyEnv
    },
    {
      type: 'list',
      name: 'model',
      message: '选择默认模型:',
      choices: provider.supportedModels,
      default: provider.defaultModel
    }
  ];

  const answers = await inquirer.prompt(questions);

  config.setProviderConfig(alias, {
    enabled: answers.enabled,
    apiKey: answers.apiKey,
    defaultModel: answers.model
  });

  console.log(chalk.green(`✅ ${provider.name} 配置已保存`));
}
