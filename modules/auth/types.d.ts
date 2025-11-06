import type { ROLE_TYPE_ENUM } from '@common/enums';

export namespace AuthType {
  type User = {
    name: null | string;
    role: null | ROLE_TYPE_ENUM | ROLE_TYPE_ENUM[];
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

  type QueryBody = {
    username: string;
    password: string;
  };

  type QueryReply = User & {
    message: string;
  };
}
