import { ChickenCard } from '@/components/shared/chicken-card';

// Type mapping to match Prisma result
export type ShowcaseChicken = {
  id: string;
  name: string;
  certNo: string | null;
  isCertified: boolean;
  media: { url: string; isMain: boolean }[];
  owner: { name: string | null; farmName: string | null };
};

interface ChickenGridProps {
  chickens: ShowcaseChicken[];
}

export function ChickenGrid({ chickens }: ChickenGridProps) {
  if (chickens.length === 0) {
    return (
      <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 border-dashed">
        <p className="text-xl text-muted-foreground font-kanit">
          ไม่พบข้อมูลไก่ที่ค้นหา
        </p>
        <p className="text-sm text-muted-foreground/60 mt-2">
          ลองปรับตัวเลือกการกรองหรือคำค้นหาใหม่
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {chickens.map((chicken) => (
        <ChickenCard
          key={chicken.id}
          id={chicken.id}
          name={chicken.name}
          imageUrl={chicken.media[0]?.url}
          ownerName={chicken.owner.name}
          farmName={chicken.owner.farmName}
          isCertified={chicken.isCertified}
          aspectRatio="portrait"
          className="border border-white/10 bg-black/40"
        />
      ))}
    </div>
  );
}
