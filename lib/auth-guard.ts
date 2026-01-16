import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export async function getSession() {
  return await auth.api.getSession({
    headers: await headers()
  });
}

export async function requireAdmin() {
  const session = await getSession();
  const user = session?.user as { role: string } | undefined;
  
  if (!session || user?.role !== 'ADMIN') {
    redirect('/');
  }
  return session;
}

export async function checkAdmin() {
    const session = await getSession();
    const user = session?.user as { role: string } | undefined;
    return session && user?.role === 'ADMIN';
}
