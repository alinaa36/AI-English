// auth.constants.ts
import { CookieOptions } from 'express';

export const ACCESS_TOKEN_COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: process.env.COOKIE_SAME_SITE as 'lax' | 'strict' | 'none',
  maxAge: +process.env.ACCESS_TOKEN_EXPIRY!,
};

export const REFRESH_TOKEN_COOKIE_OPTIONS: CookieOptions = {
  httpOnly: true,
  secure: false,
  sameSite: process.env.COOKIE_SAME_SITE as 'lax' | 'strict' | 'none',
  path: process.env.GRAPHQL_PATH,
  maxAge: +process.env.REFRESH_TOKEN_EXPIRY!,
};
