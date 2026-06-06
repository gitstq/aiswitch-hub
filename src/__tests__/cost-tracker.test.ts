import { CostTracker } from '../core/cost-tracker';
import { ConfigManager } from '../core/config';

describe('CostTracker', () => {
  let config: ConfigManager;
  let tracker: CostTracker;

  beforeEach(() => {
    config = new ConfigManager();
    tracker = new CostTracker(config);
  });

  test('should calculate monthly cost', () => {
    const cost = tracker.getMonthlyCost();
    expect(typeof cost).toBe('number');
    expect(cost).toBeGreaterThanOrEqual(0);
  });

  test('should get budget status', () => {
    const status = tracker.getBudgetStatus();
    expect(status).toHaveProperty('used');
    expect(status).toHaveProperty('total');
    expect(status).toHaveProperty('percentage');
  });
});
