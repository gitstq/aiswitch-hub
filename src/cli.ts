#!/usr/bin/env node
import { Command } from 'commander';
import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import { ConfigManager } from './core/config';
import { listCommand } from './commands/list';
import { useCommand } from './commands/use';
import { configCommand } from './commands/config';
import { runCommand } from './commands/run';
import { costCommand } from './commands/cost';
import { routeCommand } from './commands/route';

const packageJson = JSON.parse(
  fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf-8')
);

const program = new Command();
const config = new ConfigManager();

program
  .name('aiswitch')
  .description('AI CLI工具统一管理平台 - 智能路由、成本监控、一键切换')
  .version(packageJson.version, '-v, --version', '显示版本号');

// 默认命令 - 运行AI工具
program
  .argument('[args...]', '传递给AI工具的参数')
  .option('-p, --provider <alias>', '指定AI工具别名')
  .option('-t, --task <description>', '任务描述（用于智能路由）')
  .action(async (args, options) => {
    await runCommand(config, args, options);
  });

// list 命令
program
  .command('list')
  .alias('ls')
  .description('列出所有可用的AI CLI工具')
  .action(() => {
    listCommand(config);
  });

// use 命令
program
  .command('use <alias>')
  .description('设置默认的AI CLI工具')
  .action((alias) => {
    useCommand(config, alias);
  });

// config 命令
program
  .command('config <alias>')
  .description('配置指定AI工具的API密钥和参数')
  .action(async (alias) => {
    await configCommand(config, alias);
  });

// cost 命令
program
  .command('cost')
  .alias('c')
  .description('查看成本监控面板')
  .action(() => {
    costCommand(config);
  });

// route 命令
program
  .command('route <action>')
  .description('智能路由管理 (list|test|toggle)')
  .argument('[args...]', '额外参数')
  .action((action, args) => {
    routeCommand(config, action, ...args);
  });

// init 命令
program
  .command('init')
  .description('初始化配置')
  .action(() => {
    config.saveConfig();
    console.log(chalk.green('✅ AI Switch Hub 初始化完成'));
    console.log(chalk.dim('配置文件: ~/.aiswitch/config.json'));
    console.log(chalk.dim('运行 aiswitch list 查看可用工具'));
  });

// doctor 命令
program
  .command('doctor')
  .description('诊断环境并检查已安装的AI工具')
  .action(() => {
    console.log(chalk.bold('\n🔍 环境诊断\n'));
    const { execSync } = require('child_process');
    const providers = require('./core/providers').BUILTIN_PROVIDERS;

    providers.forEach((provider: any) => {
      try {
        execSync(`which ${provider.command}`, { stdio: 'pipe' });
        console.log(chalk.green(`✅ ${provider.name}: 已安装`));
      } catch {
        console.log(chalk.red(`❌ ${provider.name}: 未安装`));
        console.log(chalk.dim(`   安装: ${provider.installCommand}`));
      }
    });
    console.log('');
  });

program.parse();
