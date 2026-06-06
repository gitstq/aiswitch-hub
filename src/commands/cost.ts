import chalk from 'chalk';
import { ConfigManager } from '../core/config';
import { CostTracker } from '../core/cost-tracker';

export function costCommand(config: ConfigManager): void {
  const tracker = new CostTracker(config);
  const budget = tracker.getBudgetStatus();
  const stats = tracker.getUsageStats();

  console.log(chalk.bold('\n💰 成本监控面板\n'));

  // 预算状态
  const percentage = budget.percentage;
  const barWidth = 30;
  const filledWidth = Math.round((percentage / 100) * barWidth);
  const bar = '█'.repeat(filledWidth) + '░'.repeat(barWidth - filledWidth);

  const color = percentage >= 100 ? chalk.red : percentage >= 80 ? chalk.yellow : chalk.green;

  console.log(`月度预算: $${budget.used.toFixed(2)} / $${budget.total.toFixed(2)}`);
  console.log(color(`[${bar}] ${percentage.toFixed(1)}%`));
  console.log('');

  // 使用统计
  if (stats.length > 0) {
    console.log(chalk.bold('使用统计:'));
    stats.forEach(s => {
      console.log(`  ${s.provider}:`);
      console.log(`    调用次数: ${s.totalCalls}`);
      console.log(`    Token用量: ${s.totalTokens.toLocaleString()}`);
      console.log(`    总成本: $${s.totalCost.toFixed(4)}`);
      console.log(`    最后使用: ${new Date(s.lastUsed).toLocaleDateString()}`);
    });
  } else {
    console.log(chalk.dim('暂无使用记录'));
  }

  console.log('');
}
