import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

import { ROLE_TYPE_ENUM } from '@common/enums';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const role = request.cookies.get('user_role')?.value;

  if (role !== ROLE_TYPE_ENUM.ADMIN && pathname.startsWith('/cmspage'))
    return NextResponse.redirect(new URL('/', request.url));

  if (
    role !== ROLE_TYPE_ENUM.CUSTOMER &&
    (pathname.startsWith('/favorites') || pathname.startsWith('/orders'))
  )
    return NextResponse.redirect(new URL('/', request.url));

  if (
    role !== ROLE_TYPE_ENUM.CUSTOMER &&
    role !== undefined &&
    pathname.startsWith('/cart')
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
