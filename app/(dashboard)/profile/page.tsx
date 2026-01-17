import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { checkAdmin } from '@/lib/auth-guard';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Shield, Mail, User as UserIcon, Calendar, LogOut } from 'lucide-react';
import { authClient } from '@/lib/auth-client';

export default async function ProfilePage() {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    if (!session) {
        redirect('/');
    }

    const isAdmin = await checkAdmin();
    const user = session.user;

    return (
        <div className="container mx-auto px-4 py-8 pt-20 md:pt-24 max-w-2xl">
            <div className="space-y-6">
                {/* Header */}
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-orange-500 bg-clip-text text-transparent">
                        โปรไฟล์
                    </h1>
                    <p className="text-gray-400">
                        ข้อมูลส่วนตัวของคุณ
                    </p>
                </div>

                {/* Profile Card */}
                <div className="glass rounded-3xl p-8 border border-white/5 bg-black/40 space-y-6">
                    {/* Avatar */}
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-white/20">
                            {user.image ? (
                                <img src={user.image} alt={user.name || 'User'} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full bg-muted flex items-center justify-center">
                                    <UserIcon className="w-12 h-12 text-gray-400" />
                                </div>
                            )}
                        </div>
                        
                        {/* Role Badge */}
                        {isAdmin && (
                            <div className="flex items-center gap-2 px-4 py-1.5 bg-red-500/10 text-red-500 border border-red-500/20 text-xs font-medium rounded-full backdrop-blur-md">
                                <Shield className="w-3 h-3" />
                                <span>Administrator</span>
                            </div>
                        )}
                    </div>

                    {/* User Info */}
                    <div className="space-y-4">
                        <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                            <UserIcon className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div className="flex-1">
                                <p className="text-xs text-gray-400 mb-1">ชื่อ</p>
                                <p className="text-white font-medium">{user.name || 'ไม่ระบุ'}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                            <Mail className="w-5 h-5 text-gray-400 mt-0.5 flex-shrink-0" />
                            <div className="flex-1 min-w-0">
                                <p className="text-xs text-gray-400 mb-1">อีเมล</p>
                                <p className="text-white font-medium text-sm break-all">{user.email || 'ไม่ระบุ'}</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/5">
                            <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                            <div className="flex-1">
                                <p className="text-xs text-gray-400 mb-1">สมาชิกเมื่อ</p>
                                <p className="text-white font-medium">
                                    {user.createdAt ? new Date(user.createdAt).toLocaleDateString('th-TH', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    }) : 'ไม่ทราบ'}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Admin Actions */}
                    {isAdmin && (
                        <div className="pt-6 border-t border-white/10">
                            <Button asChild className="w-full bg-red-500 hover:bg-red-600 text-white">
                                <Link href="/admin/dashboard">
                                    <Shield className="mr-2 w-4 h-4" />
                                    เข้าสู่ระบบจัดการ (Admin Dashboard)
                                </Link>
                            </Button>
                        </div>
                    )}

                    {/* Sign Out */}
                    <div className="pt-6 border-t border-white/10">
                        <form action="/api/auth/sign-out" method="POST">
                            <Button type="submit" variant="outline" className="w-full">
                                <LogOut className="mr-2 w-4 h-4" />
                                ออกจากระบบ
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
