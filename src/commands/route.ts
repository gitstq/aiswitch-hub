import chalk from 'chalk';
import { ConfigManager } from '../core/config';
import { SmartRouter } from '../core/router';

export function routeCommand(config: ConfigManager, action: string, ...args: string[]): void {
  const router = new SmartRouter(config);

  switch (action) {
    case 'list':
      console.log(chalk.bold('\n🧭 智能路由规则\n'));
      const rules = router.getRoutingRules();
      rules.forEach(rule => {
        const status = rule.enabled ? chalk.green('●') : chalk.gray('○');
        console.log(`${status} ${rule.name} (${rule.id})`);
        console.log(`   匹配: /${rule.pattern}/i`);
        console.log(`   路由到: ${chalk.cyan(rule.provider)}`);
        console.log(`   优先级: ${rule.priority}`);
        console.log('');
      });
      break;

    case 'test':
      const task = args.join(' ');
      const result = router.route(task);
      if (result) {
        console.log(chalk.green(`✅ 任务 "${task}" 将使用: ${result.name}`));
      } else {
        console.log(chalk.yellow(`⚠️ 任务 "${task}" 未匹配任何规则，将使用默认工具`));
      }
      break;

    case 'toggle':
      const routing = config.getSmartRouting();
      routing.enabled = !routing.enabled;
      config.updateSmartRouting(routing);
      console.log(chalk.green(`✅ 智能路由已${routing.enabled ? '启用' : '禁用'}`));
      break;

    default:
      console.log(chalk.dim('用法: aiswitch route [list|test|toggle]'));
  }
}
