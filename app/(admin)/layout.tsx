import { requireAdmin } from '@/lib/auth-guard';
import { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default async function AdminLayout({ children }: { children: ReactNode }) {
    await requireAdmin();

    return (
        <div className="min-h-screen bg-[#141414] text-white font-sans selection:bg-red-500/30">
            <header className="glass sticky top-0 z-50 border-b border-white/5">
                <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <div className="flex items-center gap-6">
                        <Link href="/dashboard" className="p-2 rounded-lg hover:bg-white/10 transition text-gray-400 hover:text-white">
                            <ArrowLeft className="w-5 h-5" />
                        </Link>
                        <h1 className="text-3xl font-bold text-white tracking-tight">
                            <span className="text-primary">Admin</span> Dashboard
                        </h1>
                    </div>
                    <span className="px-4 py-1.5 bg-red-500/10 text-red-500 border border-red-500/20 text-xs font-medium rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(239,68,68,0.1)]">
                        Admin Access Only
                    </span>
                </div>
            </header>
            <main>
                <div className="max-w-7xl mx-auto py-8 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
