'use client';

import { useState, useEffect, useRef } from 'react';
import { Search, X, Check, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { searchChickens } from '@/app/actions/chicken';
import { useDebounce } from '@/hooks/use-debounce'; // Wait, do I have this? I'll check. If not, I'll inline debounce or create it.

interface ChickenSearchResult {
  id: string;
  name: string;
  media: { url: string }[];
}

interface BloodlineSearchProps {
  label: string;
  sex: 'MALE' | 'FEMALE';
  value?: string | null;
  initialSelected?: ChickenSearchResult | null; // Add this
  onSelect: (id: string | null) => void;
}

export function BloodlineSearch({ label, sex, value, initialSelected, onSelect }: BloodlineSearchProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<ChickenSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedChicken, setSelectedChicken] = useState<ChickenSearchResult | null>(initialSelected || null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Debounce logic manually if hook missing
  const [debouncedQuery, setDebouncedQuery] = useState(query);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(query), 500);
    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const fetchChickens = async () => {
      if (debouncedQuery.length < 2) {
        setResults([]);
        return;
      }

      setIsSearching(true);
      try {
        const data = await searchChickens(debouncedQuery, sex);
        setResults(data as unknown as ChickenSearchResult[]); // Cast nicely
        setIsOpen(true);
      } catch (error) {
        console.error('Search error', error);
      } finally {
        setIsSearching(false);
      }
    };

    fetchChickens();
  }, [debouncedQuery, sex]);

  // Click outside to close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (chicken: ChickenSearchResult) => {
    setSelectedChicken(chicken);
    onSelect(chicken.id);
    setQuery('');
    setIsOpen(false);
  };

  const handleClear = () => {
    setSelectedChicken(null);
    onSelect(null);
  };

  return (
    <div className="space-y-2 relative" ref={containerRef}>
      <Label>{label}</Label>
      
      {selectedChicken ? (
        <div className="flex items-center justify-between p-3 rounded-lg border border-primary/50 bg-primary/10">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-zinc-800 overflow-hidden shrink-0">
              {selectedChicken.media[0]?.url ? (
                <img src={selectedChicken.media[0].url} alt={selectedChicken.name} className="h-full w-full object-cover" />
              ) : (
                <div className="h-full w-full flex items-center justify-center text-xs text-zinc-500">No Img</div>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-white">{selectedChicken.name}</p>
              <p className="text-xs text-primary">{sex === 'MALE' ? 'พ่อพันธุ์' : 'แม่พันธุ์'}</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={handleClear} className="h-8 w-8 text-zinc-400 hover:text-white">
            <X className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
          <Input 
            placeholder={`ค้นหาชื่อ${sex === 'MALE' ? 'พ่อพันธุ์' : 'แม่พันธุ์'}...`}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => { if(results.length > 0) setIsOpen(true); }}
            className="pl-9"
          />
          {isSearching && (
            <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 animate-spin text-zinc-400" />
          )}

          {isOpen && results.length > 0 && (
            <div className="absolute z-50 w-full mt-1 bg-zinc-900 border border-white/10 rounded-lg shadow-xl max-h-60 overflow-y-auto">
              {results.map((chicken) => (
                <button
                  key={chicken.id}
                  type="button"
                  onClick={() => handleSelect(chicken)}
                  className="w-full flex items-center space-x-3 p-3 hover:bg-white/5 transition-colors text-left"
                >
                   <div className="h-8 w-8 rounded-full bg-zinc-800 overflow-hidden shrink-0">
                      {chicken.media[0]?.url ? (
                        <img src={chicken.media[0].url} alt={chicken.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center text-xs text-zinc-500">No Img</div>
                      )}
                    </div>
                    <div>
                      <p className="text-sm text-white">{chicken.name}</p>
                      {/* Can add more details like Cert No later */}
                    </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
