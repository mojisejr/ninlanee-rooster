import { getChickenDetail } from '@/app/actions/public';
import { ChickenDetailView } from '@/components/detail/chicken-detail-view';
import { ArrowLeft, Share2, Award } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const chicken = await getChickenDetail(id);

  if (!chicken) {
    return {
      title: 'ไม่พบข้อมูลไก่ | Ninlanee',
    };
  }

  return {
    title: `${chicken.name} - ${chicken.owner.farmName || 'Ninlanee'}`,
    description: chicken.description || `ดูรายละเอียดสายเลือดของ ${chicken.name}`,
    openGraph: {
      images: chicken.media[0]?.url ? [chicken.media[0].url] : [],
    },
  };
}

export default async function ChickenDetailPage({ params }: PageProps) {
  const { id } = await params;
  const chicken = await getChickenDetail(id);

  if (!chicken) {
    notFound();
  }

  // Find Main Image
  const mainImage = chicken.media.find((m: any) => m.isMain) || chicken.media[0];

  return (
    <div className="min-h-screen bg-black text-white pb-safe">
      {/* 1. Full Screen Hero */}
      <div className="relative h-[55vh] w-full">
        {mainImage ? (
          <Image 
            src={mainImage.url} 
            alt={chicken.name} 
            fill
            priority
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        ) : (
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
            <span className="text-6xl">🐔</span>
          </div>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
        
        {/* Navigation */}
        <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-20 pt-12 md:pt-4">
          <Link href="/showcase" className="p-2 rounded-full glass hover:bg-white/10 transition backdrop-blur-md bg-black/20 text-white">
            <ArrowLeft className="w-6 h-6 shadow-sm" />
          </Link>
          <button className="p-2 rounded-full glass hover:bg-white/10 transition backdrop-blur-md bg-black/20 text-white">
            <Share2 className="w-6 h-6 shadow-sm" />
          </button>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 w-full p-6 pb-20 z-10">
          <div className="flex flex-col items-start gap-2">
            
            <div className="flex items-center gap-2">
               {chicken.category && (
                 <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-primary text-white backdrop-blur-md tracking-wider uppercase">
                   {chicken.category.name}
                 </span>
               )}
               {chicken.isCertified && (
                <div className="flex items-center gap-1 text-yellow-400 bg-black/50 px-2 py-1 rounded-full backdrop-blur-sm border border-yellow-400/30">
                  <Award className="w-3 h-3" />
                  <span className="text-[10px] font-bold uppercase tracking-wider">Verified</span>
                </div>
              )}
            </div>

            <h1 className="text-4xl font-bold font-kanit text-white leading-none drop-shadow-md">
                {chicken.name}
            </h1>
            
            <p className="text-white/80 text-sm font-light">
                โดย {chicken.owner.farmName || 'Unknown Farm'}
            </p>

          </div>
        </div>
      </div>

      {/* 2. The Glass Sheet Content */}
      <div className="relative -mt-10 z-20 px-0 md:px-4 max-w-2xl mx-auto">
        <div className="glass rounded-t-3xl md:rounded-3xl p-6 min-h-[500px] backdrop-blur-3xl bg-black/60 border-t border-white/10 shadow-2xl">
          
          {/* Handle */}
          <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-8" /> 
          
          {/* Main Content (Tabs & Grid) */}
          <ChickenDetailView chicken={chicken} />

        </div>
      </div>

      {/* Fixed Bottom Action (Optional - Maybe Contact button?) */}
      <div className="fixed bottom-0 left-0 w-full p-4 glass border-t border-white/10 bg-black/80 backdrop-blur-xl z-30 pb-safe">
        <div className="max-w-2xl mx-auto flex gap-3">
             <button className="flex-1 bg-white text-black font-bold py-3 rounded-xl hover:bg-gray-200 transition">
                ติดต่อเจ้าของ
             </button>
             {chicken.breedingFee && (
                 <button className="flex-1 bg-primary text-white font-bold py-3 rounded-xl hover:bg-primary/90 transition">
                    จองผสม ({new Intl.NumberFormat('th-TH').format(chicken.breedingFee)})
                 </button>
             )}
        </div>
      </div>
      
    </div>
  );
}
