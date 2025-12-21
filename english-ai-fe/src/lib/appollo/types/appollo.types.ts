export interface RefreshTokenResponse {
  refreshTokens: boolean;
}

export interface ApolloConfig {
  uri: string;
  credentials?: RequestCredentials;
}
