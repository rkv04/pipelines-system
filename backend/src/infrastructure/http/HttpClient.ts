export interface HttpRequestConfig {
  url: string;
  method: string;
  headers?: Record<string, string>;
  queryParams?: Record<string, string>;
  body?: string;
}

export interface HttpResponse {
  ok: boolean;
  status: number;
  headers: Record<string, string>;
  body: unknown;
}

export class HttpClient {
  public async request(config: HttpRequestConfig): Promise<HttpResponse> {
    const url = this.buildUrl(config.url, config.queryParams);
    const response = await this.sendRequest(url, config);
    const body = await this.parseResponseBody(response);

    return {
      ok: this.isStatusOk(response.status),
      status: response.status,
      headers: Object.fromEntries(response.headers.entries()),
      body,
    };
  }

  private buildUrl(rawUrl: string, queryParams?: Record<string, string>): URL {
    const url = new URL(rawUrl);
    if (queryParams) {
      for (const [key, value] of Object.entries(queryParams)) {
        url.searchParams.set(key, value);
      }
    }
    return url;
  }

  private async sendRequest(url: URL, config: HttpRequestConfig): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    try {
      const { body, contentType } = this.parseRequestBody(config.body);

      const response = await fetch(url, {
        method: config.method,
        headers: {
          ...(contentType ? { 'Content-Type': contentType } : {}),
          ...config.headers,
        },
        body,
        signal: controller.signal,
      });

      return response;
    }
    catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new Error('Request timed out after 30s');
      }
      throw err;
    }
    finally {
      clearTimeout(timeoutId);
    }
  }

  private parseRequestBody(raw?: string): { body: string | undefined, contentType: string | undefined } {
    if (!raw || !raw.trim()) return { body: undefined, contentType: undefined };
    try {
      JSON.parse(raw);
      return { body: raw, contentType: 'application/json' };
    } catch {
      return { body: raw, contentType: 'text/plain' };
    }
  }

  private async parseResponseBody(response: Response): Promise<unknown> {
    const contentType = response.headers.get('Content-Type') ?? '';
    if (contentType.includes('application/json')) {
      return response.json();
    }
    if (contentType.startsWith('text/') || contentType.includes('xml') || contentType.includes('javascript')) {
      return response.text();
    }
    throw new Error(`Unsupported Content-Type: ${contentType}`);
  }

  private isStatusOk(status: number): boolean {
    return status >= 200 && status < 300;
  }
}