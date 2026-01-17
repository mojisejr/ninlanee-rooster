import { HeroSection } from '@/components/home/hero-section';
import { CategoryRow } from '@/components/home/category-row';
import { getPlatformStats, getShowcaseCategories } from '@/app/actions/public';

export const revalidate = 60; // Revalidate every 60 seconds

export default async function Home() {
  // Fetch data in parallel
  const [stats, categories] = await Promise.all([
    getPlatformStats(),
    getShowcaseCategories(),
  ]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection 
        totalChickens={stats.totalChickens}
        totalFarms={stats.totalFarms}
      />

      {/* Category Rows */}
      <div className="space-y-4 pb-16">
        {categories.map((category) => (
          <CategoryRow
            key={category.id}
            title={category.name}
            chickens={category.chickens}
          />
        ))}
      </div>
    </div>
  );
}
