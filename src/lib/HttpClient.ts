export interface HttpRequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  headers?: Record<string, string>;
  body?: unknown;
}

export class HttpError extends Error {
  public readonly status: number;
  public readonly payload: unknown;

  constructor(status: number, message: string, payload: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.payload = payload;
  }
}

export class HttpClient {
  public async request<T>(url: string, options: HttpRequestOptions = {}): Promise<T> {
    const requestInit: RequestInit = {
      method: options.method ?? "GET",
      headers: {
        ...(options.headers ?? {}),
      },
    };

    if (options.body !== undefined) {
      requestInit.body = JSON.stringify(options.body);
    }

    const response = await fetch(url, requestInit);
    const payload = await this.parsePayload(response);

    if (!response.ok) {
      throw new HttpError(response.status, this.resolveErrorMessage(response.status, payload), payload);
    }

    if (payload === null) {
      return {} as T;
    }

    return payload as T;
  }

  private async parsePayload(response: Response): Promise<unknown> {
    const contentType = response.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      return null;
    }

    try {
      return await response.json();
    } catch {
      return null;
    }
  }

  private resolveErrorMessage(status: number, payload: unknown): string {
    if (typeof payload === "object" && payload !== null) {
      const maybeError = payload as { error?: { message?: string } };
      if (typeof maybeError.error?.message === "string" && maybeError.error.message.length > 0) {
        return maybeError.error.message;
      }
    }

    return `HTTP error ${status}`;
  }
}
