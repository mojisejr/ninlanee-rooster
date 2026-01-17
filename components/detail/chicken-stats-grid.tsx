'use client';

import { Scale, Hash, Coins, Calendar } from 'lucide-react';

interface ChickenStatsGridProps {
  weight?: number | null;
  wingTag?: string | null;
  breedingFee?: number | null;
  birthDate?: Date | null;
}

export function ChickenStatsGrid({ weight, wingTag, breedingFee, birthDate }: ChickenStatsGridProps) {
  const calculateAge = (date: Date) => {
    const diff = Date.now() - new Date(date).getTime();
    const ageDate = new Date(diff); 
    const years = Math.abs(ageDate.getUTCFullYear() - 1970);
    const months = ageDate.getUTCMonth();
    
    if (years > 0) return `${years} ปี ${months} เดือน`;
    return `${months} เดือน`;
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('th-TH', { style: 'currency', currency: 'THB', minimumFractionDigits: 0 }).format(amount);
  };

  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/5 flex flex-col justify-between min-h-[100px]">
        <div className="flex items-center gap-2 text-white/60 mb-2">
          <Scale className="w-4 h-4" />
          <span className="text-xs">น้ำหนัก</span>
        </div>
        <span className="text-xl font-semibold text-white tracking-tight">
          {weight ? `${weight} กก.` : '-'}
        </span>
      </div>

      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/5 flex flex-col justify-between min-h-[100px]">
        <div className="flex items-center gap-2 text-white/60 mb-2">
          <Hash className="w-4 h-4" />
          <span className="text-xs">เบอร์กิ๊ป</span>
        </div>
        <span className="text-xl font-semibold text-white tracking-tight truncate">
          {wingTag || '-'}
        </span>
      </div>

      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/5 flex flex-col justify-between min-h-[100px]">
        <div className="flex items-center gap-2 text-white/60 mb-2">
          <Coins className="w-4 h-4 text-yellow-400" />
          <span className="text-xs">ค่าตัว/ผสม</span>
        </div>
        <span className="text-xl font-semibold text-yellow-400 tracking-tight truncate">
          {breedingFee ? formatCurrency(breedingFee) : '-'}
        </span>
      </div>

      <div className="bg-white/5 backdrop-blur-md rounded-2xl p-4 border border-white/5 flex flex-col justify-between min-h-[100px]">
        <div className="flex items-center gap-2 text-white/60 mb-2">
          <Calendar className="w-4 h-4" />
          <span className="text-xs">อายุ</span>
        </div>
        <span className="text-xl font-semibold text-white tracking-tight">
          {birthDate ? calculateAge(birthDate) : '-'}
        </span>
      </div>
    </div>
  );
}
