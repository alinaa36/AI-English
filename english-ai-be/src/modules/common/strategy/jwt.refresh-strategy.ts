import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class JwtRefreshStrategy extends PassportStrategy(
  Strategy,
  'jwt-refresh',
) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromExtractors([
        (req: Request) => {
          const token = req?.cookies?.refreshToken || null;
          return token;
        },
      ]),
      secretOrKey: process.env.JWT_SECRET!,
      ignoreExpiration: false,
      passReqToCallback: true,
    });
  }

  async validate(req: Request, payload: any) {
    if (!req || !req.cookies) {
      throw new UnauthorizedException('Invalid request context');
    }

    const refreshToken = req.cookies.refreshToken;

    if (!payload?.sub) {
      throw new UnauthorizedException('Token missing or invalid');
    }

    return {
      sub: payload.sub,
      refreshToken,
    };
  }
}
