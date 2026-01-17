import Link from 'next/link';
import { cn } from '@/lib/utils';

interface ChickenCardProps {
  id: string;
  name: string;
  imageUrl?: string;
  ownerName?: string | null;
  farmName?: string | null;
  isCertified?: boolean;
  aspectRatio?: "square" | "portrait";
  className?: string;
}

export function ChickenCard({
  id,
  name,
  imageUrl,
  ownerName,
  farmName,
  isCertified,
  aspectRatio = "square",
  className,
}: ChickenCardProps) {
  return (
    <Link
      href={`/chicken/${id}`}
      className={cn(
        'group relative block overflow-hidden rounded-lg glass transition-all hover:scale-105',
        className
      )}
    >
      {/* Image */}
      <div className={cn(
        "bg-neutral-900 relative w-full",
        aspectRatio === "square" ? "aspect-square" : "aspect-[3/4]"
      )}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-neutral-600">
            <span className="text-4xl">🐔</span>
          </div>
        )}
        
        {/* Certified Badge */}
        {isCertified && (
          <div className="absolute top-2 right-2 bg-yellow-500 text-black px-2 py-1 rounded text-xs font-bold">
            ✓ Certified
          </div>
        )}
      </div>

      {/* Info Overlay */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-4">
        <h3 className="text-white font-bold text-lg truncate">{name}</h3>
        {(farmName || ownerName) && (
          <p className="text-gray-300 text-sm truncate">
            {farmName || ownerName}
          </p>
        )}
      </div>
    </Link>
  );
}
