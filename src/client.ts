export interface VibecodeClientOptions {
  apiKey: string;
  baseUrl?: string;
}

export interface VibecodeUser {
  id?: string | number;
  [key: string]: unknown;
}

export class VibecodeApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly body: unknown,
  ) {
    super(message);
    this.name = "VibecodeApiError";
  }
}

const DEFAULT_BASE_URL = "https://vibecode.bitrix24.tech/v1";

export class VibecodeClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(options: VibecodeClientOptions) {
    if (!options.apiKey) {
      throw new Error("VibecodeClient requires an apiKey");
    }
    this.apiKey = options.apiKey;
    this.baseUrl = (options.baseUrl ?? DEFAULT_BASE_URL).replace(/\/+$/, "");
  }

  private async request<T>(path: string, init: RequestInit = {}): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    const response = await fetch(url, {
      ...init,
      headers: {
        Authorization: `Bearer ${this.apiKey}`,
        Accept: "application/json",
        ...init.headers,
      },
    });

    const text = await response.text();
    const data = text ? safeJsonParse(text) : undefined;

    if (!response.ok) {
      throw new VibecodeApiError(
        `VibeCode API request failed: ${response.status} ${response.statusText}`,
        response.status,
        data,
      );
    }

    return data as T;
  }

  /** Fetches the current authenticated account/user. GET /v1/me */
  getMe(): Promise<VibecodeUser> {
    return this.request<VibecodeUser>("/me");
  }
}

function safeJsonParse(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
