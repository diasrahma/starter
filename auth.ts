import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';
import { getUserByUsername } from '@/lib/db';
import bcrypt from 'bcryptjs';
import { z } from 'zod';

export const { auth, signIn, signOut, handlers } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      async authorize(credentials) {
        console.log('Authorize called with:', credentials);
        const parsedCredentials = z
          .object({ username: z.string(), password: z.string() })
          .safeParse(credentials);

        if (parsedCredentials.success) {
          const { username, password } = parsedCredentials.data;
          const user = getUserByUsername(username);
          if (!user) {
              console.log('User not found:', username);
              return null;
          }

          const passwordsMatch = await bcrypt.compare(password, user.password);
          if (passwordsMatch) {
              console.log('Login successful for:', username);
              return {
                  ...user,
                  id: user.id.toString(),
              };
          }
          console.log('Password mismatch');
        } else {
            console.log('Invalid credentials format');
        }

        console.log('Invalid credentials');
        return null;
      },
    }),
  ],
});
