import { CLIENT_SERVER_BASE } from 'consts/url';

export class OrdersApiService {
  static deleteList(ids: number[], reject: boolean = true): Promise<Response> {
    return fetch(`${CLIENT_SERVER_BASE}/api/delElOr?autoReject=${reject}`, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(ids),
    });
  }
}
