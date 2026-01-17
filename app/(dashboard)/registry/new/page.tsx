import { getCategories } from '@/app/actions/chicken';
import { RegistryForm } from '@/components/registry/registry-form';
import { requireAdmin } from '@/lib/auth-guard';

export default async function RegistryPage() {
  // Admin-only page guard
  await requireAdmin();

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
