import { getPendingChickens } from '@/app/actions/admin';
import ApprovalList from '@/components/admin/ApprovalList';

export default async function AdminDashboardPage() {
    const pendingChickens = await getPendingChickens();

    return (
        <div className="space-y-8 pt-20 md:pt-24">
            <div className="glass rounded-3xl p-8 border border-white/5 bg-black/40">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 mb-8">
                    <div>
                        <h3 className="text-2xl font-bold text-white tracking-tight">Pending Approvals</h3>
                        <p className="mt-2 text-sm text-zinc-400 max-w-lg">
                            ตรวจสอบความถูกต้องของข้อมูลและรูปภาพก่อนอนุมัติให้แสดงผลในหน้า Public Showcase
                        </p>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/5">
                        <span className="relative flex h-3 w-3">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-3 w-3 bg-yellow-500"></span>
                        </span>
                        <span className="text-sm font-medium text-zinc-300">
                            {pendingChickens.length} รายการรอตรวจสอบ
                        </span>
                    </div>
                </div>

                <div className="mt-6">
                    {pendingChickens.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-white/5 rounded-2xl bg-white/[0.02]">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 text-2xl">
                                ✨
                            </div>
                            <p className="text-lg font-medium text-zinc-300">All caught up!</p>
                            <p className="text-sm text-zinc-500">ไม่มีรายการรอตรวจสอบในขณะนี้</p>
                        </div>
                    ) : (
                        <ApprovalList chickens={pendingChickens} />
                    )}
                </div>
            </div>
        </div>
    );
}
