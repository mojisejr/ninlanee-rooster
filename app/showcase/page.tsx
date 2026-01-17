import { FilterSidebar } from '@/components/showcase/filter-sidebar';
import { ChickenGrid } from '@/components/showcase/chicken-grid';
import { Pagination } from '@/components/showcase/pagination';
import { getShowcaseChickens, getShowcaseCategories } from '@/app/actions/public';

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ShowcasePage(props: Props) {
  const searchParams = await props.searchParams;
  const page = Number(searchParams.page) || 1;
  const categoryId = searchParams.category as string;
  const search = searchParams.q as string;
  const sex = searchParams.sex as 'MALE' | 'FEMALE';

  // Parallel Fetching
  const [data, categories] = await Promise.all([
    getShowcaseChickens({ page, categoryId, search, sex }),
    getShowcaseCategories(),
  ]);

  return (
    <div className="min-h-screen container mx-auto px-4 pt-24 pb-16">
      {/* Header */}
      <div className="mb-12 space-y-4 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-primary/50 font-kanit">
          The Glass Gallery
        </h1>
        <p className="text-muted-foreground text-lg font-light max-w-2xl">
          รวบรวมสุดยอดพันธุกรรมควายไทยและไก่ชนคุณภาพ จากฟาร์มที่ได้รับการรับรองมาตรฐาน (Certified Farms)
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar Filter (Left) */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="sticky top-28">
            <FilterSidebar categories={categories} />
          </div>
        </aside>

        {/* Main Content (Right) */}
        <main className="flex-1 min-w-0">
          <div className="mb-6 flex items-center justify-between">
             <p className="text-muted-foreground font-kanit">
               พบข้อมูลทั้งหมด <span className="text-primary font-bold">{data.total}</span> รายการ
             </p>
          </div>

          <ChickenGrid chickens={data.chickens} />
          
          <Pagination 
            currentPage={data.currentPage} 
            totalPages={data.totalPages} 
          />
        </main>
      </div>
    </div>
  );
}
