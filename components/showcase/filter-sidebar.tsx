'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, X } from 'lucide-react';

interface Category {
  id: string;
  name: string;
}

interface FilterSidebarProps {
  categories: Category[];
  className?: string;
}

export function FilterSidebar({ categories, className }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentCategory = searchParams.get('category') || 'all';
  const currentSex = searchParams.get('sex') || 'all';
  const currentSearch = searchParams.get('q') || '';

  // Helper to update query params
  const updateQuery = useCallback((name: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value && value !== 'all') {
      params.set(name, value);
    } else {
      params.delete(name);
    }
    
    // Reset page on filter change
    params.delete('page');
    
    router.push(`/showcase?${params.toString()}`, { scroll: false });
  }, [router, searchParams]);

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const query = formData.get('search') as string;
    updateQuery('q', query);
  };

  const clearSearch = () => {
    updateQuery('q', '');
  };

  return (
    <div className={cn("space-y-8", className)}>
      {/* Search */}
      <div className="space-y-4">
        <h3 className="text-lg font-kanit font-semibold text-foreground/90">
          ค้นหา
        </h3>
        <form onSubmit={handleSearch} className="relative">
          <Input 
            name="search"
            defaultValue={currentSearch}
            placeholder="ชื่อไก่, ทะเบียน, ฟาร์ม..." 
            className="pl-10 h-12 bg-white/5 border-white/10 focus:border-primary/50 text-base"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          {currentSearch && (
            <button 
              type="button"
              onClick={clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </form>
      </div>

      {/* Categories */}
      <div className="space-y-4">
        <h3 className="text-lg font-kanit font-semibold text-foreground/90">
          หมวดหมู่
        </h3>
        <div className="space-y-2">
          <Button
            variant="ghost"
            className={cn(
              "w-full justify-start text-base font-kanit",
              currentCategory === 'all' && "bg-primary/20 hover:bg-primary/30 text-primary"
            )}
            onClick={() => updateQuery('category', 'all')}
          >
            ทั้งหมด
          </Button>
          {categories.map((category) => (
            <Button
              key={category.id}
              variant="ghost"
              className={cn(
                "w-full justify-start text-base font-kanit",
                currentCategory === category.id && "bg-primary/20 hover:bg-primary/30 text-primary"
              )}
              onClick={() => updateQuery('category', category.id)}
            >
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Sex Filter */}
      <div className="space-y-4">
        <h3 className="text-lg font-kanit font-semibold text-foreground/90">
          เพศ
        </h3>
        <div className="flex flex-col space-y-2">
          <Button
            variant="outline"
            className={cn(
              "justify-start font-kanit font-light",
              currentSex === 'all' && "bg-primary/20 hover:bg-primary/30 text-primary border-primary/20",
              currentSex !== 'all' && "border-white/10 hover:bg-white/5"
            )}
            onClick={() => updateQuery('sex', 'all')}
          >
            ทั้งหมด
          </Button>
          <Button
            variant="outline"
            className={cn(
              "justify-start font-kanit font-light",
              currentSex === 'MALE' && "bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border-blue-500/20",
              currentSex !== 'MALE' && "border-white/10 hover:bg-white/5"
            )}
            onClick={() => updateQuery('sex', 'MALE')}
          >
            เพศผู้ (พ่อพันธุ์/ไก่หนุ่ม)
          </Button>
          <Button
            variant="outline"
            className={cn(
              "justify-start font-kanit font-light",
              currentSex === 'FEMALE' && "bg-pink-500/20 hover:bg-pink-500/30 text-pink-400 border-pink-500/20",
              currentSex !== 'FEMALE' && "border-white/10 hover:bg-white/5"
            )}
            onClick={() => updateQuery('sex', 'FEMALE')}
          >
            เพศเมีย (แม่พันธุ์/ไก่สาว)
          </Button>
        </div>
      </div>
    </div>
  );
}
