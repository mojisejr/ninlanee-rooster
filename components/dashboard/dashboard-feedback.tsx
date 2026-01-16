'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useEffect, Suspense } from 'react';
import { toast } from 'sonner';

function FeedbackLogic() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const success = searchParams.get('success');
    if (success === 'true') {
      // Use a custom ID to prevent duplicate toasts in StrictMode
      toast.success('บันทึกข้อมูลสำเร็จ', { id: 'dashboard-success' });
      // Replace URL to remove query param without refresh
      router.replace('/dashboard');
    }
  }, [searchParams, router]);

  return null;
}

export function DashboardFeedback() {
  return (
    <Suspense fallback={null}>
      <FeedbackLogic />
    </Suspense>
  );
}
