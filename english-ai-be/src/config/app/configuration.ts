import { access } from "fs";

function getEnvVar(key: string) {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing environment variable: ${key}`);
  }
  return value;
}

export default () => ({
  port: +getEnvVar('PORT'),
  jwt: {
    secret: getEnvVar('JWT_SECRET'),
    accessTokenExpiresIn: getEnvVar('ACCESS_TOKEN_EXPIRES_IN'),
    refreshTokenExpiresIn: getEnvVar('REFRESH_TOKEN_EXPIRES_IN'),
  },
  cookie: {
    expAccess: +getEnvVar('ACCESS_TOKEN_EXPIRY'), 
    expRefresh: +getEnvVar('REFRESH_TOKEN_EXPIRY'),
    sameSite: getEnvVar('COOKIE_SAME_SITE'),
    path: getEnvVar('GRAPHQL_PATH')
  },
  cache: {
    host: getEnvVar('REDIS_HOST'),
    port: +getEnvVar('REDIS_PORT'),
  },
  google: {
    clientID: getEnvVar('GOOGLE_CLIENT_ID'),
    clientSecret: getEnvVar('GOOGLE_CLIENT_SECRET'),
    callbackURL: getEnvVar('GOOGLE_CALLBACK_URL'),  
  }

});