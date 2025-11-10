import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { ROLE_TYPE_ENUM } from '@common/enums';
import { atobTokenJwt } from '@auth/utils';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get('access_token');
  const role = token ? atobTokenJwt(token.value.split('.')[1]).role : null;

  if (
    (pathname.startsWith('/cmspage') && !Array.isArray(role)) ||
    (Array.isArray(role) && role.length === 0)
  )
    return NextResponse.redirect(new URL('/', request.url));

  if (pathname.startsWith('/favorites') && role !== ROLE_TYPE_ENUM.CUSTOMER)
    return NextResponse.redirect(new URL('/', request.url));

  if (pathname.startsWith('/orders') && role !== ROLE_TYPE_ENUM.CUSTOMER)
    return NextResponse.redirect(new URL('/', request.url));

  if (
    pathname.startsWith('/cart') &&
    role !== null &&
    role !== ROLE_TYPE_ENUM.CUSTOMER
  )
    return NextResponse.redirect(new URL('/', request.url));

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/cmspage/:path*',
    '/cart/:path*',
    '/favorites/:path*',
    '/orders/:path*',
  ],
};
