import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { adminRoles } from './consts/adminRoles';

// This function can be marked `async` if using `await` inside
export function middleware(request: NextRequest) {
  const userRoleCookie = request.cookies.get('userRole');
  let userRole;
  if (userRoleCookie) {
    try {
      userRole = JSON.parse(decodeURIComponent(userRoleCookie));
    } catch (e) {
      userRole = userRoleCookie;
    }
  }
  const isAdmin =
    Array.isArray(userRole) &&
    userRole.some((role) => adminRoles.includes(role));
  if (!isAdmin) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  // if (userRole !== 'SUPER_ADMIN' || !userRole) {
  //   return NextResponse.redirect(new URL('/', request.url));
  // }
  
  return NextResponse.next();
}

// See "Matching Paths" below to learn more
export const config = {
  matcher: '/cmspage/:path*',
};
