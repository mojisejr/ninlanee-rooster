import { getChickenById, getCategories } from '@/app/actions/chicken';
import { notFound, redirect } from 'next/navigation';
import { RegistryForm } from '@/components/registry/registry-form';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Edit Chicken | Ninlanee',
};

type Props = {
    params: Promise<{ id: string }>;
};

export default async function EditChickenPage({ params }: Props) {
    const { id } = await params;

    const [chicken, categories] = await Promise.all([
        getChickenById(id),
        getCategories(),
    ]);

    if (!chicken) {
        redirect('/dashboard');
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold text-white mb-8 text-center text-gradient">
                แก้ไขข้อมูล: {chicken.name}
            </h1>
            <RegistryForm categories={categories} initialData={chicken} />
        </div>
    );
}
