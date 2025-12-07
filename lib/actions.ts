'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { createAdminUser, completeInstall, setSetting, saveSiteSettings, updateUser, updateUserPassword, saveThemeOptions } from '@/lib/db';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { headers } from 'next/headers';
import { checkRateLimit, resetRateLimit } from '@/lib/rate-limit';

export async function authenticate(
  prevState: string | undefined,
  formData: FormData,
) {
  // Get client IP for rate limiting
  const headersList = await headers();
  const ip = headersList.get('x-forwarded-for') || headersList.get('x-real-ip') || 'unknown';
  
  // Check rate limit
  const rateLimit = checkRateLimit(ip);
  if (!rateLimit.allowed) {
    const seconds = Math.ceil(rateLimit.resetIn / 1000);
    return `Too many login attempts. Please try again in ${seconds} seconds.`;
  }
  
  try {
    const data = Object.fromEntries(formData);
    await signIn('credentials', {
      ...data,
      redirectTo: '/admin',
    });
    // Reset rate limit on successful login
    resetRateLimit(ip);
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case 'CredentialsSignin':
          return 'Invalid credentials.';
        default:
          return 'Something went wrong.';
      }
    }
    throw error;
  }
}

export async function installApp(prevState: string | undefined, formData: FormData) {
    const username = formData.get('username') as string;
    const password = formData.get('password') as string;
    const siteName = formData.get('siteName') as string;

    if (!username || !password) {
        return 'Missing fields';
    }

    try {
        await createAdminUser(username, password, siteName || 'Admin');
        if (siteName) {
            saveSiteSettings({ siteName });
        }
        completeInstall();
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Unknown error';
        return 'Failed to install: ' + message;
    }

    redirect('/admin');
}

export async function updateTheme(themeName: string) {
    setSetting('theme', themeName);
    revalidatePath('/');
}

export async function saveSettings(prevState: { success: boolean; message: string } | undefined, formData: FormData) {
    const siteName = formData.get('siteName') as string;
    const siteDescription = formData.get('siteDescription') as string;
    const logo = formData.get('logo') as string;
    const favicon = formData.get('favicon') as string;

    try {
        saveSiteSettings({
            siteName,
            siteDescription,
            logo,
            favicon,
        });
        revalidatePath('/');
        revalidatePath('/admin/settings');
        return { success: true, message: 'Settings saved successfully!' };
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Unknown error';
        return { success: false, message: 'Failed to save: ' + message };
    }
}

export async function updateUserAction(prevState: { success: boolean; message: string } | undefined, formData: FormData) {
    const id = parseInt(formData.get('id') as string);
    const username = formData.get('username') as string;
    const name = formData.get('name') as string;
    const password = formData.get('password') as string;

    try {
        updateUser(id, username, name);
        if (password && password.length >= 6) {
            await updateUserPassword(id, password);
        }
        revalidatePath('/admin/users');
        return { success: true, message: 'User updated successfully!' };
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Unknown error';
        return { success: false, message: 'Failed to update: ' + message };
    }
}

export async function saveThemeOptionsAction(prevState: { success: boolean; message: string } | undefined, formData: FormData) {
    const themeName = formData.get('themeName') as string;
    const options: Record<string, string> = {};
    
    // Extract all form fields except themeName
    formData.forEach((value, key) => {
        if (key !== 'themeName' && typeof value === 'string') {
            options[key] = value;
        }
    });

    try {
        saveThemeOptions(themeName, options);
        revalidatePath('/');
        revalidatePath(`/admin/themes/${themeName}`);
        return { success: true, message: 'Theme options saved successfully!' };
    } catch (e: unknown) {
        const message = e instanceof Error ? e.message : 'Unknown error';
        return { success: false, message: 'Failed to save: ' + message };
    }
}
