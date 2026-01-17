'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { chickenSchema, type ChickenFormData } from '@/lib/schemas';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { ImageUpload } from '@/components/registry/image-upload';
import { BloodlineSearch } from '@/components/registry/bloodline-search';
import { createChicken, updateChicken } from '@/app/actions/chicken';
import { unstable_rethrow } from 'next/navigation';
import { Loader2, ArrowRight, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner';

interface RegistryFormProps {
  categories: { id: string; name: string }[];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  initialData?: any;
}

export function RegistryForm({ categories, initialData }: RegistryFormProps) {
  // const router = useRouter();
  const [step, setStep] = useState(1);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [imageUrls, setImageUrls] = useState<string[]>(initialData?.media?.map((m: any) => m.url) || []);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ChickenFormData>({
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    resolver: zodResolver(chickenSchema) as any,
    defaultValues: initialData ? {
      name: initialData.name,
      categoryId: initialData.categoryId,
      sex: initialData.sex,
      birthDate: initialData.birthDate ? new Date(initialData.birthDate).toISOString().split('T')[0] : '', // Format YYYY-MM-DD
      color: initialData.color || '',
      description: initialData.description || '',
      weight: initialData.weight || undefined,
      wingTag: initialData.wingTag || '',
      breedingFee: initialData.breedingFee || undefined,
      operationalStatus: initialData.operationalStatus || 'READY',
      sireId: initialData.sireId || undefined,
      damId: initialData.damId || undefined,
    } : {
      sex: 'MALE',
      operationalStatus: 'READY',
    },
  });

  const onSubmit = async (data: ChickenFormData) => {
    setIsSubmitting(true);
    try {
      const res = initialData 
        ? await updateChicken(initialData.id, data, imageUrls)
        : await createChicken(data, imageUrls);
      
      // If redirect happens in Server Action, the component unmounts.
      // If we are here, it might be an error or the redirect hasn't happened yet.
      // Since createChicken creates a redirect on success, we check for explicit failure.
      
      if (res && !res.success) {
        toast.error(res.message);
        setIsSubmitting(false);
      }
    } catch (error) {
      unstable_rethrow(error);
      console.error(error);
      toast.error('Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextToImages = async () => {
    const valid = await form.trigger(['name', 'categoryId', 'sex', 'birthDate', 'color', 'description', 'weight', 'wingTag', 'breedingFee', 'operationalStatus']);
    if (valid) setStep(2);
  };

  const nextToBloodline = () => {
    if (imageUrls.length === 0) {
      toast.error('กรุณาอัปโหลดรูปอย่างน้อย 1 รูป');
      return;
    }
    setStep(3);
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6 bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl">
      <div className="mb-8 flex justify-center space-x-4">
        <div className={`h-2 w-16 rounded-full transition-colors ${step >= 1 ? 'bg-primary' : 'bg-white/10'}`} />
        <div className={`h-2 w-16 rounded-full transition-colors ${step >= 2 ? 'bg-primary' : 'bg-white/10'}`} />
        <div className={`h-2 w-16 rounded-full transition-colors ${step >= 3 ? 'bg-primary' : 'bg-white/10'}`} />
      </div>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        {step === 1 && (
          <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-xl font-semibold text-white mb-4">ข้อมูลพื้นฐาน</h2>
            
            <div className="space-y-2">
              <Label>ชื่อไก่ / Name</Label>
              <Input {...form.register('name')} placeholder="เช่น เจ้าแดงเพลิง" />
              {form.formState.errors.name && (
                <p className="text-red-500 text-xs">{form.formState.errors.name.message}</p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                 <Label>ประเภท / Category</Label>
                 <select 
                  {...form.register('categoryId')}
                  defaultValue=""
                  className="flex h-12 w-full rounded-md border border-white/10 bg-black/50 px-3 py-1 text-sm shadow-sm backdrop-blur-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-white"
                 >
                   <option value="" disabled>เลือกหมวดหมู่</option>
                   {categories.map((c) => (
                     <option key={c.id} value={c.id} className="bg-zinc-900">{c.name}</option>
                   ))}
                 </select>
                 {form.formState.errors.categoryId && (
                    <p className="text-red-500 text-xs">{form.formState.errors.categoryId.message}</p>
                  )}
              </div>
              
              <div className="space-y-2">
                <Label>เพศ / Sex</Label>
                <div className="flex space-x-4 pt-2">
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" value="MALE" {...form.register('sex')} className="accent-primary" />
                    <span className="text-sm text-gray-300">ตัวผู้</span>
                  </label>
                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input type="radio" value="FEMALE" {...form.register('sex')} className="accent-primary" />
                    <span className="text-sm text-gray-300">ตัวเมีย</span>
                  </label>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>วันเกิด (โดยประมาณ)</Label>
                <Input type="date" {...form.register('birthDate')} className="dark:[color-scheme:dark]" />
              </div>
              <div className="space-y-2">
                <Label>สี / ตำหนิเด่น</Label>
                <Input {...form.register('color')} placeholder="เช่น สาแดง, แข้งดำ" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>น้ำหนัก (กก.)</Label>
                <Input type="number" step="0.1" {...form.register('weight')} placeholder="เช่น 2.7" />
              </div>
              <div className="space-y-2">
                <Label>เบอร์กิ๊ป / เลขหู</Label>
                <Input {...form.register('wingTag')} placeholder="เช่น TAG-123" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
               <div className="space-y-2">
                 <Label>สถานะปัจจุบัน</Label>
                 <select 
                   {...form.register('operationalStatus')}
                   className="flex h-10 w-full rounded-md border border-white/10 bg-black/50 px-3 py-1 text-sm shadow-sm backdrop-blur-md focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary text-white"
                 >
                   <option value="READY">พร้อมใช้งาน / พร้อมผสม</option>
                   <option value="BREEDING">กำลังผสมพันธุ์ / ติดภารกิจ</option>
                   <option value="RESTING">พักฟื้น</option>
                   <option value="SOLD">ย้ายค่ายแล้ว (Sold)</option>
                   <option value="RETIRED">ปลดเกษียณ</option>
                 </select>
               </div>
               <div className="space-y-2">
                 <Label>ราคารับผสม / ค่าตัว</Label>
                 <Input type="number" {...form.register('breedingFee')} placeholder="ระบุหากต้องการ" />
               </div>
            </div>

            <div className="space-y-2">
              <Label>รายละเอียดเพิ่มเติม / Story</Label>
              <Textarea {...form.register('description')} placeholder="เชิงชน, ที่มา, ประวัติ..." />
            </div>

            <div className="pt-4 flex justify-end">
              <Button type="button" onClick={nextToImages} className="w-full md:w-auto">
                ถัดไป <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-xl font-semibold text-white mb-4">รูปภาพ (Images)</h2>
            
            <div className="space-y-2">
              <Label>รูปภาพ (สูงสุด 3 รูป)</Label>
              <div className="bg-white/5 p-4 rounded-xl border border-white/5">
                <ImageUpload onImagesChange={setImageUrls} initialImages={imageUrls} />
              </div>
              <p className="text-xs text-gray-500">รูปแรกจะเป็นรูปหลัก (Cover)</p>
            </div>

            <div className="pt-6 flex justify-between gap-4">
              <Button type="button" variant="outline" onClick={() => setStep(1)} disabled={isSubmitting}>
                <ArrowLeft className="mr-2 w-4 h-4" /> ย้อนกลับ
              </Button>
              <Button type="button" onClick={nextToBloodline} className="w-full md:w-auto" disabled={imageUrls.length === 0}>
                ถัดไป (สายเลือด) <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </div>
            {imageUrls.length === 0 && (
              <p className="text-center text-xs text-red-400">กรุณาอัปโหลดรูปอย่างน้อย 1 รูป</p>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-xl font-semibold text-white mb-4">สายเลือด (Pedigree)</h2>
            <p className="text-sm text-gray-400 -mt-3 mb-4">ระบุพ่อพันธุ์และแม่พันธุ์เพื่อเชื่อมโยง Pedigree (ไม่บังคับ)</p>
            
            <div className="space-y-6">
               <BloodlineSearch 
                  label="พ่อพันธุ์ / Sire" 
                  sex="MALE" 
                  value={form.watch('sireId')}
                  initialSelected={initialData?.sire}
                  onSelect={(id) => form.setValue('sireId', id ?? undefined)} 
                />
               
               <BloodlineSearch 
                  label="แม่พันธุ์ / Dam" 
                  sex="FEMALE" 
                  value={form.watch('damId')}
                  initialSelected={initialData?.dam}
                  onSelect={(id) => form.setValue('damId', id ?? undefined)} 
                />
            </div>

            <div className="pt-6 flex justify-between gap-4">
              <Button type="button" variant="outline" onClick={() => setStep(2)} disabled={isSubmitting}>
                <ArrowLeft className="mr-2 w-4 h-4" /> ย้อนกลับ
              </Button>
              <Button type="submit" className="flex-1" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> บันทึกข้อมูล
                  </>
                ) : (
                  'ยืนยันการลงทะเบียน'
                )}
              </Button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
