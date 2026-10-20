import { config } from "../config";

export interface ApiResponse<T = any> {
  status: number;
  headers: Record<string, string>;
  data: T;
  rawText: string;
}

export interface RequestOptions {
  headers?: Record<string, string>;
  token?: string;
}

export class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string = config.targetApiUrl) {
    this.baseUrl = baseUrl.replace(/\/+$/, "");
  }

  private async request<T>(
    method: string,
    path: string,
    body?: any,
    options?: RequestOptions
  ): Promise<ApiResponse<T>> {
    const url = path.startsWith("http")
      ? path
      : `${this.baseUrl}/${path.replace(/^\/+/, "")}`;

    const headers: Record<string, string> = {
      Accept: "application/json, text/plain, */*",
      ...(options?.headers || {}),
    };

    if (options?.token) {
      headers["Authorization"] = `Bearer ${options.token}`;
    }

    let payload: string | undefined = undefined;
    if (body !== undefined) {
      if (typeof body === "string") {
        payload = body;
        if (!headers["Content-Type"]) {
          headers["Content-Type"] = "text/plain";
        }
      } else {
        payload = JSON.stringify(body);
        if (!headers["Content-Type"]) {
          headers["Content-Type"] = "application/json";
        }
      }
    }

    const response = await fetch(url, {
      method,
      headers,
      body: payload,
    });

    const responseHeaders: Record<string, string> = {};
    response.headers.forEach((value, key) => {
      responseHeaders[key.toLowerCase()] = value;
    });

    const rawText = await response.text();
    let data: any = rawText;
    const contentType = responseHeaders["content-type"] || "";
    if (contentType.includes("application/json") && rawText.length > 0) {
      try {
        data = JSON.parse(rawText);
      } catch {
        data = rawText;
      }
    }

    return {
      status: response.status,
      headers: responseHeaders,
      data: data as T,
      rawText,
    };
  }

  async get<T = any>(path: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>("GET", path, undefined, options);
  }

  async post<T = any>(path: string, body?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>("POST", path, body, options);
  }

  async put<T = any>(path: string, body?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>("PUT", path, body, options);
  }

  async patch<T = any>(path: string, body?: any, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>("PATCH", path, body, options);
  }

  async delete<T = any>(path: string, options?: RequestOptions): Promise<ApiResponse<T>> {
    return this.request<T>("DELETE", path, undefined, options);
  }
}

export const defaultApiClient = new ApiClient();
