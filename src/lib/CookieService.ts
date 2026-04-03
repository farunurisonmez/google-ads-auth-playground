export interface CookieSetOptions {
  days?: number;
  path?: string;
  sameSite?: "Lax" | "Strict" | "None";
}

export class CookieService {
  private readonly documentRef: Document;

  constructor(documentRef: Document = document) {
    this.documentRef = documentRef;
  }

  public set(name: string, value: string, options: CookieSetOptions = {}): void {
    const days = options.days ?? 365;
    const path = options.path ?? "/";
    const sameSite = options.sameSite ?? "Lax";
    const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();

    this.documentRef.cookie =
      `${encodeURIComponent(name)}=${encodeURIComponent(value)}; ` +
      `expires=${expires}; path=${path}; SameSite=${sameSite}`;
  }

  public get(name: string): string | null {
    const key = `${encodeURIComponent(name)}=`;
    const cookies = this.documentRef.cookie.split(";");

    for (const cookiePart of cookies) {
      const cookie = cookiePart.trim();
      if (cookie.startsWith(key)) {
        return decodeURIComponent(cookie.slice(key.length));
      }
    }

    return null;
  }

  public remove(name: string, path = "/"): void {
    this.documentRef.cookie =
      `${encodeURIComponent(name)}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}; SameSite=Lax`;
  }
}
