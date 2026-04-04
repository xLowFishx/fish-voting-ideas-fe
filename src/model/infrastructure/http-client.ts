export interface HttpClientI {
  get(url: string, request?: RequestInit): Promise<Response>;
  post(url: string, request?: RequestInit): Promise<Response>;
  put(url: string, request?: RequestInit): Promise<Response>;
  delete(url: string, request?: RequestInit): Promise<Response>;
}

export class HttpClient implements HttpClientI {
  async get(url: string, request: RequestInit = {}): Promise<Response> {
    return this.execute(url, { ...request, method: "GET" });
  }

  async post(url: string, request: RequestInit = {}): Promise<Response> {
    const headers = this.mergeHeaders({ "Content-Type": "application/json" }, request.headers);
    return this.execute(url, {
      ...request,
      method: "POST",
      headers,
    });
  }

  async put(url: string, request: RequestInit = {}): Promise<Response> {
    const headers = this.mergeHeaders({ "Content-Type": "application/json" }, request.headers);
    return this.execute(url, {
      ...request,
      method: "PUT",
      headers,
    });
  }

  async delete(url: string, request: RequestInit = {}): Promise<Response> {
    return this.execute(url, { ...request, method: "DELETE" });
  }

  private async execute(url: string, request: RequestInit): Promise<Response> {
    const response = await fetch(url, request);
    if (!response.ok) {
      throw new Error(`Request failed: ${request.method} ${url} - HTTP ${response.status}`);
    }
    return response;
  }

  private mergeHeaders(baseHeaders?: HeadersInit, requestHeaders?: HeadersInit): Headers {
    const merged = new Headers(baseHeaders);
    if (requestHeaders) {
      new Headers(requestHeaders).forEach((value, key) => merged.set(key, value));
    }
    return merged;
  }
}
