import { validateEnv } from './env.validation';

describe('Environment validation', () => {
  it('should provide default configuration', () => {
    const config = validateEnv({});

    expect(config).toEqual({
      NODE_ENV: 'development',
      PORT: 3000,
    });
  });

  it('should convert PORT into a number', () => {
    const config = validateEnv({
      PORT: '4000',
    });

    expect(config.PORT).toBe(4000);
  });

  it('should reject an invalid port', () => {
    expect(() => validateEnv({ PORT: 'invalid' })).toThrow();
  });

  it('should reject an unsupported environment', () => {
    expect(() => validateEnv({ NODE_ENV: 'unknown' })).toThrow();
  });

  it('should reject an out-of-range port', () => {
    expect(() => validateEnv({ PORT: '70000' })).toThrow();
  });
});
