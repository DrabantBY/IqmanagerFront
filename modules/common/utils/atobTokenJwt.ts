import type { CommonType } from '@common/types';

export const atobTokenJwt = (tokenPayload: string) => {
  const base64Str = tokenPayload.replace(/[-_]/g, (s) =>
    s === '-' ? '+' : '/',
  );

  const size = base64Str.length + 4 - (base64Str.length % 4 || 4);
  console.log(tokenPayload);
  return JSON.parse(
    atob(base64Str.padEnd(size, '=')),
  ) as CommonType.TokenJwtPayload;
};
