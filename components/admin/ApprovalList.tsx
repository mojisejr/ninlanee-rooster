'use client';

import { useTransition } from 'react';
import { approveChicken, rejectChicken } from '@/app/actions/admin';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function ApprovalList({ chickens }: { chickens: any[] }) {
    const router = useRouter();
    const [isPending, startTransition] = useTransition();

    const handleApprove = (id: string) => {
        const promise = new Promise(async (resolve, reject) => {
            const res = await approveChicken(id);
            if (res.success) resolve(res);
            else reject(new Error(res.message));
        });

        toast.promise(promise, {
            loading: 'กำลังอนุมัติ...',
            success: 'อนุมัติเรียบร้อยแล้ว',
            error: (err: any) => `เกิดข้อผิดพลาด: ${err.message}`,
        });
    };

    const handleReject = (id: string) => {
       if (!confirm('ยืนยันที่จะปฏิเสธ?')) return;

       startTransition(async () => {
             const res = await rejectChicken(id);
             if (res.success) {
                  toast.success(res.message);
             } else {
                  toast.error(res.message);
             }
         });
    };

    return (
        <div className="space-y-4">
            {chickens.map((chicken) => (
                <div 
                    key={chicken.id} 
                    className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-6 p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                    {/* Status Dot */}
                    <div className="absolute top-5 right-5 h-2 w-2 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)] sm:hidden"></div>

                    {/* Image */}
                    <div className="flex-shrink-0 relative h-20 w-20 sm:h-24 sm:w-24 rounded-xl overflow-hidden bg-[#0a0a0a] border border-white/10 shadow-lg group-hover:shadow-red-900/10 transition-shadow">
                        {chicken.media && chicken.media.length > 0 ? (
                            <Image
                                src={chicken.media[0].url}
                                alt={chicken.name}
                                fill
                                className="object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                        ) : (
                            <div className="flex items-center justify-center h-full text-zinc-600 text-xs">
                                No Img
                            </div>
                        )}
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0 space-y-1">
                        <div className="flex items-center gap-2">
                             <h3 className="text-lg font-semibold text-white truncate leading-tight">
                                {chicken.name}
                            </h3>
                            <span className="hidden sm:block h-2 w-2 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]"></span>
                        </div>
                       
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-sm text-zinc-400">
                             <p className="flex items-center gap-1">
                                <span className="text-zinc-600">สายพันธุ์:</span>
                                <span className="text-zinc-300 font-medium">{chicken.category?.name || '-'}</span>
                             </p>
                             <span className="hidden sm:block w-1 h-1 rounded-full bg-zinc-700"></span>
                             <p className="flex items-center gap-1 font-mono text-xs">
                                <span className="text-zinc-600">User ID:</span> 
                                <button 
                                  onClick={() => navigator.clipboard.writeText(chicken.ownerId)}
                                  className="text-zinc-300 hover:text-white transition-colors underline decoration-dotted underline-offset-2"
                                  title="Click to copy"
                                >
                                  {chicken.ownerId.slice(0, 8)}...{chicken.ownerId.slice(-4)}
                                </button>
                             </p>
                        </div>
                        
                        <p className="text-xs text-zinc-500 pt-1 font-mono">
                            Submitted: {new Date(chicken.updatedAt).toLocaleDateString('th-TH')}
                        </p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-3 w-full sm:w-auto pt-2 sm:pt-0">
                         <button
                            onClick={() => handleApprove(chicken.id)}
                            disabled={isPending}
                            className="flex-1 sm:flex-none px-5 py-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium hover:bg-emerald-500/20 hover:scale-105 active:scale-95 transition-all duration-200 backdrop-blur-md cursor-pointer"
                        >
                            Approve
                        </button>
                        <button
                            onClick={() => handleReject(chicken.id)}
                            disabled={isPending}
                            className="flex-1 sm:flex-none px-5 py-2 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 text-sm font-medium hover:bg-rose-500/20 hover:scale-105 active:scale-95 transition-all duration-200 backdrop-blur-md cursor-pointer"
                        >
                            Reject
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
