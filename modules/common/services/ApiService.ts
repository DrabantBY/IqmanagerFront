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

  static #baseRequest(
    method: string,
    url: string,
    options?: RequestParamsType,
  ) {
    const searchParams = options?.params
      ? `?${new URLSearchParams(options.params)}`
      : '';

    return fetch(`${url}${searchParams}`, {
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
}
