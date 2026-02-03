import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtSignOptions } from '@nestjs/jwt';

type JwtExpiresIn = JwtSignOptions['expiresIn'];

@Injectable()
export class AppConfig {
  readonly jwt: {
    secret: string;
    accessTokenExpiresIn: JwtExpiresIn;
    refreshTokenExpiresIn: JwtExpiresIn;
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

  readonly google: { 
    clientId: string;
    clientSecret: string;
    callbackURL: string;
  };

  readonly port: number;

  constructor(private configService: ConfigService) {
    this.port = this.configService.get<number>('port')!;

    this.jwt = {
      secret: this.configService.get<string>('jwt.secret')!,
      accessTokenExpiresIn: this.configService.get<JwtExpiresIn>(
        'jwt.accessTokenExpiresIn',
      )!,
      refreshTokenExpiresIn: this.configService.get<JwtExpiresIn>(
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

    this.google = { 
      clientId: this.configService.get<string>('google.clientID')!,
      clientSecret: this.configService.get<string>('google.clientSecret')!,
      callbackURL: this.configService.get<string>('google.callbackURL')!,
    };
  }
}
