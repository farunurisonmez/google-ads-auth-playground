interface GoogleOAuthTokenResponse {
  access_token?: string;
  error?: string;
}

interface GoogleTokenClient {
  requestAccessToken(options?: { prompt?: string }): void;
}

interface GoogleAccountsOAuth2 {
  initTokenClient(config: {
    client_id: string;
    scope: string;
    callback: (response: GoogleOAuthTokenResponse) => void;
    error_callback?: (error: unknown) => void;
  }): GoogleTokenClient;
  revoke(token: string, callback?: (response: { error?: string } | undefined) => void): void;
}

interface GoogleIdentityApi {
  accounts: {
    oauth2: GoogleAccountsOAuth2;
  };
}

interface Window {
  google?: GoogleIdentityApi;
}
