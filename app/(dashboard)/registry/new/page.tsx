import { getCategories } from '@/app/actions/chicken';
import { RegistryForm } from '@/components/registry/registry-form';
import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function RegistryPage() {
  const session = await auth.api.getSession({
    headers: await headers()
  });

  if (!session) {
    redirect('/');
  }

  const categories = await getCategories();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8 text-center space-y-2">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
          ลงทะเบียนไก่ใหม่
        </h1>
        <p className="text-gray-400">
          กรอกข้อมูลให้ครบถ้วนเพื่อสร้างประวัติไก่ในระบบ Ninlanee
        </p>
      </div>
      
      <RegistryForm categories={categories} />
    </div>
  );
}
