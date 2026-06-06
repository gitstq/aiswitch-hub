import { SmartRouter } from '../core/router';
import { ConfigManager } from '../core/config';

describe('SmartRouter', () => {
  let config: ConfigManager;
  let router: SmartRouter;

  beforeEach(() => {
    config = new ConfigManager();
    router = new SmartRouter(config);
  });

  test('should route code tasks to codex', () => {
    const result = router.route('write a function to sort array');
    expect(result).not.toBeNull();
    expect(result?.alias).toBe('codex');
  });

  test('should route chat tasks to claude', () => {
    const result = router.route('explain this concept to me');
    expect(result).not.toBeNull();
    expect(result?.alias).toBe('claude');
  });

  test('should return null for unmatched tasks', () => {
    const result = router.route('xyz unknown task');
    expect(result).toBeNull();
  });
});
