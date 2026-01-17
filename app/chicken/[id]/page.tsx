import { getChickenDetail } from '@/app/actions/public';
import { VerticalPedigree } from '@/components/detail/vertical-pedigree';
import { ArrowLeft, MessageCircle, Phone, Share2, Award } from 'lucide-react';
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
  const mainImage = chicken.media.find(m => m.isMain) || chicken.media[0];

  return (
    <div className="min-h-screen bg-black text-white pb-24">
      {/* 1. Full Screen Hero */}
      <div className="relative h-[60vh] w-full">
        {mainImage ? (
          <Image 
            src={mainImage.url} 
            alt={chicken.name} 
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        ) : (
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
            <span className="text-6xl">🐔</span>
          </div>
        )}
        
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black" />
        
        {/* Navigation */}
        <div className="absolute top-0 left-0 w-full p-4 flex justify-between items-center z-20">
          <Link href="/showcase" className="p-2 rounded-full glass hover:bg-white/10 transition">
            <ArrowLeft className="w-6 h-6 text-white" />
          </Link>
          <button className="p-2 rounded-full glass hover:bg-white/10 transition">
            <Share2 className="w-6 h-6 text-white" />
          </button>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-0 left-0 w-full p-6 pb-12 z-10">
          <div className="flex items-start justify-between">
            <div>
              {chicken.category && (
                 <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-primary/80 text-white mb-2 backdrop-blur-md">
                   {chicken.category.name}
                 </span>
              )}
              <h1 className="text-4xl font-bold font-kanit mb-1 text-shadow-lg">{chicken.name}</h1>
              {chicken.isCertified && (
                <div className="flex items-center gap-2 text-yellow-400">
                  <Award className="w-4 h-4" />
                  <span className="text-sm font-bold">Ninlanee Certified</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 2. The Glass Sheet Content */}
      <div className="relative -mt-6 z-20 px-4">
        <div className="glass rounded-3xl p-6 min-h-[400px] backdrop-blur-2xl">
          <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6" /> {/* Handle */}
          
          {/* Owner Info */}
          <div className="flex items-center gap-4 mb-8 pb-6 border-b border-white/5">
            <div className="relative w-12 h-12 rounded-full bg-neutral-800 flex items-center justify-center overflow-hidden border border-white/10">
              {chicken.owner.image ? (
                <Image src={chicken.owner.image} alt={chicken.owner.name || ''} fill className="object-cover" sizes="48px" />
              ) : (
                <span className="text-lg">👤</span>
              )}
            </div>
            <div>
              <p className="text-sm text-gray-400">Owner</p>
              <p className="font-bold text-lg">{chicken.owner.farmName || chicken.owner.name}</p>
            </div>
            {chicken.owner.phone && (
               <a href={`tel:${chicken.owner.phone}`} className="ml-auto p-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10">
                 <Phone className="w-5 h-5 text-green-400" />
               </a>
            )}
          </div>

          {/* Vertical Pedigree */}
          <div className="mb-8">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <span className="w-1 h-6 bg-primary rounded-full" />
              Genetic Lineage
            </h3>
            <VerticalPedigree sire={chicken.sire} dam={chicken.dam} />
          </div>

          {/* Description */}
          {chicken.description && (
            <div className="mb-24">
               <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <span className="w-1 h-6 bg-gray-500 rounded-full" />
                About
              </h3>
              <p className="text-gray-300 leading-relaxed font-light">
                {chicken.description}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 3. Sticky Action Bar */}
      <div className="fixed bottom-0 left-0 w-full p-4 glass border-t border-white/10 z-50 flex items-center justify-between pb-8">
         <div className="text-xs text-gray-400">
            สนใจพันธุกรรมนี้?
            <br />
            <span className="text-white font-bold text-sm">ติดต่อฟาร์มโดยตรง</span>
         </div>
         <a 
           href={`https://line.me/R/ti/p/~${chicken.owner.phone}`} 
           target="_blank" 
           rel="noopener noreferrer"
           className="flex items-center gap-2 bg-[#06C755] hover:bg-[#05b04d] text-white px-6 py-3 rounded-xl font-bold font-kanit transition-all active:scale-95 shadow-lg shadow-green-900/20"
         >
           <MessageCircle className="w-5 h-5" />
           ทักไลน์จอง
         </a>
      </div>
    </div>
  );
}
