export const Env = {
  NODE_ENV: 'NODE_ENV',
  PORT: 'PORT',
  JWT_ACCESS_SECRET: 'JWT_ACCESS_SECRET',
  JWT_ACCESS_EXPIRATION: 'JWT_ACCESS_EXPIRATION',
  JWT_REFRESH_SECRET: 'JWT_REFRESH_SECRET',
  JWT_REFRESH_EXPIRATION: 'JWT_REFRESH_EXPIRATION',
  DATABASE_URL: 'DATABASE_URL',
} as const;

type EnvKey = (typeof Env)[keyof typeof Env];

export const getEnv = (key: EnvKey, fallback?: string) => {
  const value = process.env[key];

  if (value) {
    return value;
  }

  if (typeof fallback !== 'undefined') {
    return fallback;
  }

  throw new Error(`Missing environment variable: ${key}`);
};
