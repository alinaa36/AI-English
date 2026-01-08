// src/redis/redis.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { RedisOptions } from 'ioredis';
import { redisConfig } from 'src/config/redis/redis.config';
import { RedisService } from './services/redis.service';
import { AppConfig } from 'src/config/app/app.config';
import { AppConfigModule } from 'src/config/app/config.module';

@Module({
  imports: [AppConfigModule],
  providers: [
    RedisService,
    {
      provide: 'REDIS_OPTIONS',
      useFactory: (configService: AppConfig): RedisOptions =>
        redisConfig(configService),
      inject: [AppConfig],
    },
  ],
  exports: [RedisService],
})
export class RedisModule {}
