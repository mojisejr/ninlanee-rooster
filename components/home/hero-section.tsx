import Link from 'next/link';
import { Button } from '@/components/ui/button';

interface HeroSectionProps {
  totalChickens: number;
  totalFarms: number;
}

export function HeroSection({ totalChickens, totalFarms }: HeroSectionProps) {
  return (
    <section className="relative min-h-[70vh] flex items-center justify-center overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-red-900/20 via-black to-yellow-900/20" />
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center space-y-8">
        {/* Main Heading */}
        <div className="space-y-2">
          <p className="text-primary font-bold tracking-[0.2em] uppercase text-sm md:text-base">
            Ninlanee Farm
          </p>
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight">
            นินลนีย์ <span className="text-primary italic">ฟาร์ม</span>
          </h1>
          <div className="flex items-center justify-center gap-4 text-xl md:text-3xl font-medium text-gray-300">
            <span>ควายไทย</span>
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            <span>ไก่ชน</span>
          </div>
        </div>

        {/* Stats Bar */}
        <div className="flex flex-wrap justify-center gap-8 py-8">
          <div className="glass px-8 py-4 rounded-lg">
            <div className="text-4xl font-bold text-primary">{totalChickens}+</div>
            <div className="text-gray-300">ไก่ที่ได้รับการรับรอง</div>
          </div>
          <div className="glass px-8 py-4 rounded-lg">
            <div className="text-4xl font-bold text-primary">{totalFarms}+</div>
            <div className="text-gray-300">ฟาร์มในระบบ</div>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Link href="/showcase">
            <Button size="lg" variant="primary">
              ค้นหาพ่อพันธุ์
            </Button>
          </Link>
          <Link href="/registry">
            <Button size="lg" variant="glass">
              ลงทะเบียนไก่ของคุณ
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
