import { NextResponse } from 'next/server';

export async function middleware(request) {
  const token = request.cookies.get('token')?.value;
  const pathname = request.nextUrl.pathname;
  
  console.log('🔍 Middleware Check:', {
    pathname,
    hasToken: !!token,
  });

  // Public routes (no auth required)
  const publicRoutes = ['/login', '/register', '/'];
  if (publicRoutes.includes(pathname)) {
    console.log('✅ Public route, allowing access');
    return NextResponse.next();
  }

  // Profiles page - allow everyone
  if (pathname === '/profiles' || pathname.startsWith('/profiles/')) {
    console.log('✅ Profiles route, allowing access');
    return NextResponse.next();
  }

  // Protected routes - BUT DON'T BLOCK, let the page handle auth
  // This is because httpOnly cookies from localhost:5000 won't be accessible here
  const isProtectedRoute = pathname.startsWith('/userdashboard') || 
                          pathname.startsWith('/admindashboard') ||
                          pathname.startsWith('/myprofile');
  
  if (isProtectedRoute) {
    console.log('⚠️ Protected route - allowing but page will verify auth');
    // Don't redirect here - let the page component handle authentication
    return NextResponse.next();
  }

  console.log('✅ Allowing access');
  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ]
};