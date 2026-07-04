import { withAuth } from 'next-auth/middleware';
import { NextResponse } from 'next/server';

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const isAdmin = token?.role === 'ADMIN';
    const isAuthPage =
      req.nextUrl.pathname.startsWith('/login') ||
      req.nextUrl.pathname.startsWith('/register');

    // Si l'utilisateur est connecté et tente d'accéder à une page d'authentification
    if (isAuthPage && token) {
      return NextResponse.redirect(new URL('/admin/dashboard', req.url));
    }

    // Si c'est une page admin et que l'utilisateur n'est pas admin
    if (req.nextUrl.pathname.startsWith('/admin') && !isAdmin) {
      return NextResponse.redirect(new URL('/', req.url));
    }

    return NextResponse.next();
  },
  {
    callbacks: {
      // Important: ne pas imposer l'auth sur /login et /register.
      // withAuth va quand même appeler cette callback pour matcher ci-dessous.
      authorized: ({ token, req }) => {
        const path = req.nextUrl.pathname;
        const isAuthPage =
          path.startsWith('/login') || path.startsWith('/register');
        if (isAuthPage) return true;
        return !!token;
      },
    },
  }
);

export const config = {
  // Ne pas bloquer les routes NextAuth/APIs.
  matcher: ['/admin/:path*', '/login', '/register'],
};


