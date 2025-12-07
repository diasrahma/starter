import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
  pages: {
    signIn: '/login',
    newUser: '/install',
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isOnAdmin = nextUrl.pathname.startsWith('/admin');
      const isOnInstall = nextUrl.pathname.startsWith('/install');
      const isOnLogin = nextUrl.pathname.startsWith('/login');
      const isApiUpload = nextUrl.pathname.startsWith('/api/upload');
      
      // Protect admin routes
      if (isOnAdmin) {
        if (isLoggedIn) return true;
        return false; // Redirect to login
      }
      
      // Protect upload API - require authentication
      if (isApiUpload) {
        if (isLoggedIn) return true;
        return Response.json({ error: 'Unauthorized' }, { status: 401 });
      }
      
      // If logged in and trying to access login page, redirect to admin
      if (isOnLogin && isLoggedIn) {
        return Response.redirect(new URL('/admin', nextUrl));
      }
      
      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;
