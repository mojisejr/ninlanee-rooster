'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

interface ParentLinkProps {
  label: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chicken?: any | null;
}

function ParentLink({ label, chicken }: ParentLinkProps) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const image = chicken?.media?.find((m: any) => m.isMain)?.url || chicken?.media?.[0]?.url || '/placeholder-chicken.jpg';

  if (!chicken) {
    return (
      <div className="flex flex-col gap-2">
        <span className="text-xs text-white/40 font-bold uppercase tracking-wider pl-1">{label}</span>
        <div className="h-24 w-full rounded-2xl bg-white/5 border border-white/5 flex items-center justify-center border-dashed">
            <span className="text-white/20 text-xs">ไม่พบข้อมูลในระบบ</span>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-2">
        <span className="text-xs text-primary font-bold uppercase tracking-wider pl-1">{label}</span>
        <Link href={`/chicken/${chicken.id}`} className="group relative h-24 w-full rounded-2xl border border-white/10 bg-black/40 overflow-hidden hover:border-primary/50 transition-all">
            <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
            <Image 
                src={image} 
                alt={chicken.name}     
                fill 
                className="object-cover transition-transform duration-500 group-hover:scale-110 opacity-80 group-hover:opacity-100" 
            />
            <div className="absolute bottom-3 left-3 z-20 max-w-[80%]">
                <p className="text-sm font-bold text-white leading-tight group-hover:text-primary transition-colors truncate">{chicken.name}</p>
            </div>
            <ArrowRight className="absolute bottom-3 right-3 z-20 w-4 h-4 text-white/50 group-hover:text-primary transition-colors transform group-hover:translate-x-1" />
        </Link>
    </div>
  );
}

interface NavigationalPedigreeProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  sire?: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  dam?: any;
}

export function NavigationalPedigree({ sire, dam }: NavigationalPedigreeProps) {
  return (
    <div className="space-y-4 mb-8">
      <h3 className="text-lg font-semibold text-white flex items-center gap-2 pl-1">
        <span className="w-1 h-5 bg-primary rounded-full"/>
        สายเลือด (Lineage)
      </h3>
      <div className="grid grid-cols-2 gap-4">
        <ParentLink label="Sire (พ่อพันธุ์)" chicken={sire} />
        <ParentLink label="Dam (แม่พันธุ์)" chicken={dam} />
      </div>
    </div>
  )
}
