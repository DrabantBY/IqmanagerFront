import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { adminRoles } from './consts/adminRoles';

export function middleware(request: NextRequest) {
  const userRoleCookie = request.cookies.get('userRole');
  let userRole;

  if (userRoleCookie?.value) {
    try {
      userRole = JSON.parse(decodeURIComponent(userRoleCookie.value));
    } catch (e) {
      userRole = userRoleCookie.value;
    }
  }

  const isAdmin =
    Array.isArray(userRole) &&
    userRole.some((role) => adminRoles.includes(role));

  if (!isAdmin) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/cmspage/:path*',
};
