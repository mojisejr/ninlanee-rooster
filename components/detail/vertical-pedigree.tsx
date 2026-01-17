import Link from 'next/link';
import Image from 'next/image';

interface PedigreeChicken {
  id: string;
  name: string;
  media: { url: string; isMain: boolean }[];
  sire?: { id: string; name: string; media: { url: string; isMain: boolean }[] } | null;
  dam?: { id: string; name: string; media: { url: string; isMain: boolean }[] } | null;
}

interface VerticalPedigreeProps {
  sire?: PedigreeChicken | null;
  dam?: PedigreeChicken | null;
}

export function VerticalPedigree({ sire, dam }: VerticalPedigreeProps) {
  return (
    <div className="space-y-8 py-8 px-4">
      {/* Level 2: Parents */}
      <div className="grid grid-cols-2 gap-4">
        {/* Father Side */}
        <ParentColumn parent={sire} role="sire" />
        
        {/* Mother Side */}
        <ParentColumn parent={dam} role="dam" />
      </div>

      {/* Connection Visual (Dashed Line) */}
      <div className="absolute left-1/2 top-20 bottom-0 w-px border-l border-dashed border-white/10 -z-10" />
    </div>
  );
}

function ParentColumn({ parent, role }: { parent?: PedigreeChicken | null, role: 'sire' | 'dam' }) {
  if (!parent) {
    return (
      <div className="flex flex-col items-center justify-center opacity-30 p-4 border border-dashed border-white/10 rounded-xl aspect-[3/4]">
        <span className="text-4xl mb-2">{role === 'sire' ? '🐓' : 'mh'}</span>
        <span className="text-xs">{role === 'sire' ? 'ไม่ระบุพ่อ' : 'ไม่ระบุแม่'}</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col space-y-4">
      {/* Profile Card */}
      <Link href={`/chicken/${parent.id}`} className="group relative block aspect-[3/4] rounded-xl overflow-hidden glass border border-white/10">
        {parent.media[0] ? (
          <Image 
            src={parent.media[0].url} 
            alt={parent.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 33vw"
          />
        ) : (
          <div className="w-full h-full bg-neutral-900 flex items-center justify-center">
             <span className="text-2xl opacity-50">N/A</span>
          </div>
        )}
        <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/80 to-transparent z-10">
          <p className="text-xs text-secondary font-bold uppercase tracking-wider mb-1">
            {role === 'sire' ? 'Father' : 'Mother'}
          </p>
          <p className="text-sm font-bold truncate text-white">{parent.name}</p>
        </div>
      </Link>

      {/* Grandparents (Level 3) - Compact List */}
      <div className="space-y-2 pl-2 border-l-2 border-white/5">
        <GrandParentItem ancestor={parent.sire} label={role === 'sire' ? 'PGF' : 'MGF'} />
        <GrandParentItem ancestor={parent.dam} label={role === 'sire' ? 'PGM' : 'MGM'} />
      </div>
    </div>
  );
}

function GrandParentItem({ ancestor, label }: { ancestor?: { id: string; name: string } | null, label: string }) {
  if (!ancestor) return null;

  return (
    <Link href={`/chicken/${ancestor.id}`} className="flex items-center gap-2 group">
      <div className="w-1 h-1 rounded-full bg-white/20 group-hover:bg-primary" />
      <span className="text-[10px] text-white/40 font-mono">{label}</span>
      <span className="text-xs text-gray-400 group-hover:text-primary transition-colors truncate max-w-[80px]">
        {ancestor.name}
      </span>
    </Link>
  );
}
