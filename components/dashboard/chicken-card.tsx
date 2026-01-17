import Image from 'next/image';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Edit2 } from 'lucide-react';
import { DeleteChickenButton } from './delete-button';

interface ChickenCardProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  chicken: any; // Using any for quick scaffolding, strictly should be Prisma type
}

export function ChickenCard({ chicken }: ChickenCardProps) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const mainImage = chicken.media.find((m: any) => m.isMain)?.url || chicken.media[0]?.url || '/placeholder-chicken.jpg';

    return (
        <div className="group relative overflow-hidden rounded-xl border border-white/10 bg-black/40 backdrop-blur-md transition-all hover:border-primary/50">
            {/* Image Aspect Ratio 4:3 */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image 
                    src={mainImage} 
                    alt={chicken.name} 
                    fill 
                    className="object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                
                {/* Status Badge */}
                <div className="absolute top-2 left-2 flex gap-1">
                    {chicken.isCertified ? (
                        <Badge variant="success">Certified</Badge>
                    ) : chicken.isApproved ? (
                        <Badge variant="glass">Approved</Badge>
                    ) : (
                        <Badge variant="warning">Pending</Badge>
                    )}
                </div>
            </div>

            <div className="p-4 space-y-2">
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-semibold text-lg text-white group-hover:text-primary transition-colors">
                            {chicken.name}
                        </h3>
                        <p className="text-xs text-gray-400">{chicken.category.name}</p>
                    </div>
                </div>

                <div className="pt-2 flex justify-end gap-2 border-t border-white/5">
                   {/* Actions */}
                   <Button variant="ghost" size="sm" asChild>
                       <Link href={`/registry/edit/${chicken.id}`}>
                           <Edit2 className="w-4 h-4" />
                       </Link>
                   </Button>
                   <DeleteChickenButton id={chicken.id} />
                </div>
            </div>
        </div>
    )
}
