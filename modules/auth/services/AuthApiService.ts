import { CLIENT_SERVER_BASE, PERFORMER_SERVER_BASE } from 'consts/url';

export class AuthApiService {
  static async fetchSmsSignCode(
    phone: string | number,
    isPerformer: boolean,
  ): Promise<Response> {
    const baseUrl = isPerformer ? PERFORMER_SERVER_BASE : CLIENT_SERVER_BASE;

    return fetch(`${baseUrl}/api/getCode?p=${phone}`);
  }

  static async fetchSmsResetCode(
    phone: string | number,
    isPerformer: boolean,
  ): Promise<Response> {
    const baseUrl = isPerformer ? PERFORMER_SERVER_BASE : CLIENT_SERVER_BASE;

    return fetch(`${baseUrl}/api/pswdResetCode?p=${phone}`);
  }
}
