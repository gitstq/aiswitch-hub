import { ConfigManager } from '../core/config';

describe('ConfigManager', () => {
  let config: ConfigManager;

  beforeEach(() => {
    config = new ConfigManager();
  });

  test('should load default config', () => {
    const cfg = config.getConfig();
    expect(cfg.defaultProvider).toBeDefined();
    expect(cfg.costTracking.enabled).toBe(true);
    expect(cfg.smartRouting.enabled).toBe(false);
  });

  test('should set and get default provider', () => {
    config.setDefaultProvider('gemini');
    expect(config.getDefaultProvider()).toBe('gemini');
  });

  test('should manage provider config', () => {
    config.setProviderConfig('claude', {
      enabled: true,
      apiKey: 'test-key',
      defaultModel: 'claude-sonnet-4'
    });

    const providerConfig = config.getProviderConfig('claude');
    expect(providerConfig?.enabled).toBe(true);
    expect(providerConfig?.apiKey).toBe('test-key');
  });

  test('should manage aliases', () => {
    config.addAlias('x', 'custom');
    expect(config.getAlias('x')).toBe('custom');
  });
});
