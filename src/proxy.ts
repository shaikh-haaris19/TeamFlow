import { clerkMiddleware } from '@clerk/nextjs/server';
import { NextResponse } from "next/server";

export default clerkMiddleware(async (auth, req) => {

  const { isAuthenticated } = await auth();

  // FOR UNAUTHENTICATED USERS, REDIRECT TO SIGN-IN
  if (
    req.nextUrl.pathname === '/dashboard' && !isAuthenticated ||
    req.nextUrl.pathname.startsWith('/dashboard/') && !isAuthenticated
  ) {

    // Redirect to the sign-in page
    return NextResponse.redirect(
      new URL('/sign-in', req.url)
    );

  }


  // AUTHENTICATED USERS TRYING TO ACCESS SIGN-IN OR SIGN-UP PAGES, REDIRECT TO DASHBOARD
  if (
    req.nextUrl.pathname === '/sign-up' && isAuthenticated ||
    req.nextUrl.pathname === '/sign-in' && isAuthenticated ||
    req.nextUrl.pathname.startsWith('/sign-in/') && isAuthenticated ||
    req.nextUrl.pathname.startsWith('/sign-up/') && isAuthenticated
  ) {
    // Redirect to the dashboard
    return NextResponse.redirect(
      new URL('/dashboard', req.url)
    );
  }

});

export const config = {

  /* 

  Matches All Path Except :
  * - _next/static (static files)
  * - _next/image (image optimization files)
  * - favicon.ico 
  * - public/ (public files)
  
  */

  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|public/).*)"
  ],
};