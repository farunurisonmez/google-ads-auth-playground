const DEFAULT_SCOPE = "https://www.googleapis.com/auth/adwords";

export interface AuthLoginInput {
  clientId: string;
  redirectUri: string;
  scope?: string;
}

export class RedirectStartedError extends Error {
  constructor() {
    super("OAuth redirect flow started.");
    this.name = "RedirectStartedError";
  }
}

export class AuthService {
  private readonly locationRef: Location;
  private readonly historyRef: History;
  private readonly googleResolver: () => GoogleIdentityApi | undefined;

  constructor(
    locationRef: Location = window.location,
    historyRef: History = window.history,
    googleResolver: () => GoogleIdentityApi | undefined = () => window.google,
  ) {
    this.locationRef = locationRef;
    this.historyRef = historyRef;
    this.googleResolver = googleResolver;
  }

  public getCurrentPageRedirectUri(): string {
    const url = new URL(this.locationRef.href);
    url.hash = "";
    url.search = "";
    return url.toString();
  }

  public consumeTokenFromUrlHash(): string | null {
    const hash = this.locationRef.hash.startsWith("#") ? this.locationRef.hash.slice(1) : this.locationRef.hash;
    const params = new URLSearchParams(hash);
    const token = params.get("access_token");

    if (!token) {
      return null;
    }

    this.historyRef.replaceState(null, "", this.locationRef.pathname);
    return token;
  }

  public async login(input: AuthLoginInput): Promise<string> {
    const scope = input.scope ?? DEFAULT_SCOPE;
    const normalizedRedirectUri = this.normalizeRedirectUri(input.redirectUri);

    if (this.canUsePopup()) {
      try {
        return await this.requestPopupToken(input.clientId, scope);
      } catch {
        this.startRedirectFlow(input.clientId, normalizedRedirectUri, scope);
        throw new RedirectStartedError();
      }
    }

    this.startRedirectFlow(input.clientId, normalizedRedirectUri, scope);
    throw new RedirectStartedError();
  }

  public async revokeAccessToken(accessToken: string): Promise<void> {
    const googleApi = this.googleResolver();
    const revoke = googleApi?.accounts?.oauth2?.revoke;

    if (typeof revoke !== "function") {
      return;
    }

    await new Promise<void>((resolve, reject) => {
      let settled = false;

      const settleSuccess = () => {
        if (settled) {
          return;
        }
        settled = true;
        resolve();
      };

      const settleError = (message: string) => {
        if (settled) {
          return;
        }
        settled = true;
        reject(new Error(message));
      };

      revoke(accessToken, (response) => {
        if (response?.error) {
          settleError(`OAuth revoke error: ${response.error}`);
          return;
        }

        settleSuccess();
      });

      window.setTimeout(() => {
        settleSuccess();
      }, 2500);
    });
  }

  private normalizeRedirectUri(value: string): string {
    const parsed = new URL(value);
    parsed.hash = "";
    return parsed.toString();
  }

  private canUsePopup(): boolean {
    const googleApi = this.googleResolver();
    return typeof googleApi?.accounts?.oauth2?.initTokenClient === "function";
  }

  private requestPopupToken(clientId: string, scope: string): Promise<string> {
    const googleApi = this.googleResolver();
    if (!googleApi) {
      return Promise.reject(new Error("Google Identity Services script is not available."));
    }

    return new Promise<string>((resolve, reject) => {
      let settled = false;

      const tokenClient = googleApi.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope,
        callback: (tokenResponse: GoogleOAuthTokenResponse) => {
          if (settled) {
            return;
          }
          settled = true;

          if (tokenResponse.error) {
            reject(new Error(`OAuth error: ${tokenResponse.error}`));
            return;
          }

          if (!tokenResponse.access_token) {
            reject(new Error("OAuth access token could not be received."));
            return;
          }

          resolve(tokenResponse.access_token);
        },
        error_callback: () => {
          if (settled) {
            return;
          }
          settled = true;
          reject(new Error("OAuth popup flow failed."));
        },
      });

      tokenClient.requestAccessToken({ prompt: "consent" });
    });
  }

  private startRedirectFlow(clientId: string, redirectUri: string, scope: string): void {
    const endpoint = new URL("https://accounts.google.com/o/oauth2/v2/auth");
    endpoint.searchParams.set("client_id", clientId);
    endpoint.searchParams.set("redirect_uri", redirectUri);
    endpoint.searchParams.set("response_type", "token");
    endpoint.searchParams.set("scope", scope);
    endpoint.searchParams.set("include_granted_scopes", "true");
    endpoint.searchParams.set("state", "gads-auth-playground");

    this.locationRef.assign(endpoint.toString());
  }
}
