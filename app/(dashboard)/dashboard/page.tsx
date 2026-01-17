import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { getUserChickens } from '@/app/actions/chicken';
import { ChickenCard } from '@/components/dashboard/chicken-card';
import Link from 'next/link';
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { redirect } from 'next/navigation';
import { DashboardFeedback } from '@/components/dashboard/dashboard-feedback';
import { checkAdmin } from '@/lib/auth-guard';

export default async function DashboardPage() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        redirect('/');
    }

    const isAdmin = await checkAdmin();
    const chickens = await getUserChickens();

    return (
        <div className="container mx-auto px-4 py-8 pt-20 md:pt-24">
            <DashboardFeedback />
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">My Farm</h1>
                    <p className="text-gray-400">จัดการข้อมูลไก่และสายพันธุ์ของคุณ</p>
                </div>
                {isAdmin && (
                    <Button asChild className="bg-primary hover:bg-primary/90 text-white shadow-lg shadow-primary/20">
                        <Link href="/registry/new">
                            <Plus className="mr-2 w-4 h-4" /> ลงทะเบียนไก่ใหม่
                        </Link>
                    </Button>
                )}
            </div>

            {chickens.length === 0 ? (
                <div className="flex flex-col justify-center items-center h-[50vh] border border-white/10 rounded-2xl bg-white/5 backdrop-blur-sm">
                    <div className="text-center space-y-4">
                        <div className="bg-white/10 rounded-full p-4 w-16 h-16 mx-auto flex items-center justify-center">
                            <span className="text-3xl">🐔</span>
                        </div>
                        <div>
                            <h3 className="text-xl font-semibold">ยังไม่มีข้อมูลไก่</h3>
                            <p className="text-gray-400">{isAdmin ? 'เริ่มสร้างคอลเลกชันสายพันธุ์ของคุณเลย' : 'คุณยังไม่มีไก่ในระบบ'}</p>
                        </div>
                        {isAdmin && (
                            <Button asChild variant="outline">
                                <Link href="/registry/new">ลงทะเบียนตัวแรก</Link>
                            </Button>
                        )}
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {chickens.map((chicken) => (
                        <ChickenCard key={chicken.id} chicken={chicken} />
                    ))}
                </div>
            )}
        </div>
    );
}
