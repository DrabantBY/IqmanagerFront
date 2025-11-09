import type { ROLE_TYPE_ENUM } from '@common/enums';

export namespace AuthType {
  type User = {
    name: null | string;
    role: null | ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
    phone?: string;
    logged?: boolean;
    agent?: boolean;
    favorites?: number[];
    blockStatus?: boolean;
    region?: null | string;
    country?: null | string;
    city?: null | string;
  };

  type TokenJwtPayload = {
    sub: string;
    role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
    exp: number;
    iat: number;
  };

  type LoginQueryBody = {
    username: string;
    password: string;
    role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
  };

  type SignupQueryBody = {
    name: string;
    lastName: string;
    login: string;
    password: string;
    code: string;
    role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
  };

  type SignupQueryReply = {
    username: string;
    lastname: string;
    phone: string;
    role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
  };

  type ResetQueryBody = {
    login: string;
    password: string;
    code: string;
    role: ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
  };
}
