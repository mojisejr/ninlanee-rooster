'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { deleteChicken } from '@/app/actions/chicken';
import { Trash2, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

export function DeleteChickenButton({ id }: { id: string }) {
    const [isDeleting, setIsDeleting] = useState(false);
    const router = useRouter();

    const handleDelete = async () => {
        if (!confirm('คุณแน่ใจว่าต้องการลบไก่ตัวนี้?')) return;
        
        setIsDeleting(true);
        try {
            const res = await deleteChicken(id);
            if (res.success) {
                // Optionally refresh or simpler let server action revalidatePath handle it
                // But revalidatePath might not refresh current client cache immediately without router.refresh
                router.refresh();
            } else {
                alert(res.message);
            }
        } catch (error) {
            alert('Delete failed');
        } finally {
            setIsDeleting(false);
        }
    };

    return (
        <Button 
            variant="ghost" 
            size="sm" 
            className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
            onClick={handleDelete}
            disabled={isDeleting}
        >
            {isDeleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
        </Button>
    )
}
