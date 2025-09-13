type RequestParamsType = {
  params?: Record<string, string>;
  headers?: Record<string, string>;
  credentials?: boolean;
  body?: BodyInit;
};

export class ApiService {
  static #defaultHeader = {
    'Content-Type': 'application/json',
  };

  static async #baseRequest(
    method: string,
    url: string,
    options?: RequestParamsType,
  ) {
    const searchParams = options?.params
      ? `?${new URLSearchParams(options.params)}`
      : '';

    const response = await fetch(`${url}${searchParams}`, {
      method,
      headers:
        options?.body && options.body instanceof FormData
          ? {
              ...options?.headers,
            }
          : { ...this.#defaultHeader, ...options?.headers },
      credentials: options?.credentials ? 'include' : 'same-origin',
      body: options?.body,
    });

    if (!response.ok) {
      throw new Error(`Error code: ${response.status}`);
    }

    return response;
  }

  static get(url: string, options?: RequestParamsType) {
    return this.#baseRequest('GET', url, options);
  }

  static post(url: string, options?: RequestParamsType) {
    return this.#baseRequest('POST', url, options);
  }

  static put(url: string, options?: RequestParamsType) {
    return this.#baseRequest('PUT', url, options);
  }

  static delete(url: string, options?: RequestParamsType) {
    return this.#baseRequest('DELETE', url, options);
  }

  static patch(url: string, options?: RequestParamsType) {
    return this.#baseRequest('PATCH', url, options);
  }
}
