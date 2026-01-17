import { ChickenCard } from '@/components/shared/chicken-card';

interface Chicken {
  id: string;
  name: string;
  isCertified: boolean;
  media: Array<{ url: string }>;
  owner: {
    name: string | null;
    farmName: string | null;
  };
}

interface CategoryRowProps {
  title: string;
  chickens: Chicken[];
}

export function CategoryRow({ title, chickens }: CategoryRowProps) {
  if (chickens.length === 0) return null;

  return (
    <section className="py-8">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-6">{title}</h2>
        
        {/* Horizontal Scrollable Container */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4 scrollbar-hide">
          <div className="flex gap-4 min-w-min">
            {chickens.map((chicken) => (
              <ChickenCard
                key={chicken.id}
                id={chicken.id}
                name={chicken.name}
                imageUrl={chicken.media[0]?.url}
                ownerName={chicken.owner.name}
                farmName={chicken.owner.farmName}
                isCertified={chicken.isCertified}
                className="w-64 flex-shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
