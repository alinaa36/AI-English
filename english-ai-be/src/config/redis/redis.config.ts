import { RedisOptions } from 'ioredis';
import { AppConfig } from '../app/app.config';

export const redisConfig = (appConfig: AppConfig): RedisOptions => ({
  host: appConfig.cache.host,
  port: appConfig.cache.port,
});
