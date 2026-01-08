import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class AppConfig {
  readonly jwt: {
    secret: string;
    accessTokenExpiresIn: string;
    refreshTokenExpiresIn: string;
  };

  readonly cookie: {
    expAccess: number;
    expRefresh: number;
    sameSite: string;
    path: string;
  };

  readonly database: {
    host: string;
    port: number;
  };

  readonly cache: {
    host: string;
    port: number;
  };

  readonly port: number;

  constructor(private configService: ConfigService) {
    this.port = this.configService.get<number>('port')!;

    this.jwt = {
      secret: this.configService.get<string>('jwt.secret')!,
      accessTokenExpiresIn: this.configService.get<string>(
        'jwt.accessTokenExpiresIn',
      )!,
      refreshTokenExpiresIn: this.configService.get<string>(
        'jwt.refreshTokenExpiresIn',
      )!,
    };

    this.database = {
      host: this.configService.get<string>('database.host')!,
      port: this.configService.get<number>('database.port')!,
    };

    this.cookie = {
      expAccess: this.configService.get<number>('cookie.expAccess')!,
      expRefresh: this.configService.get<number>('cookie.expRefresh')!,
      sameSite: this.configService.get<string>('cookie.sameSite')!,
      path: this.configService.get<string>('cookie.path')!,
    };

    this.cache = {
      host: this.configService.get<string>('cache.host')!,
      port: this.configService.get<number>('cache.port')!,
    };
  }
}
