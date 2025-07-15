import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, ArrowLeft, ArrowRight, TrendingUp, Sparkles } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { FilterOptions } from '@/types';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ToolCard from '@/components/ToolCard';
import FilterSidebar from '@/components/FilterSidebar';
import { aiTools, categories } from '@/data/mockData';

const Index = () => {
  const { language, isRTL, t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<FilterOptions>({
    search: '',
    category: '',
    pricing: '',
    arabicSupport: null,
    country: '',
    sortBy: 'latest',
    language: language
  });

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setFilters({ ...filters, search: searchQuery });
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      pricing: '',
      arabicSupport: null,
      country: '',
      sortBy: 'latest',
      language: language
    });
    setSearchQuery('');
  };

  // Filter and sort tools
  const filteredTools = aiTools.filter(tool => {
    if (filters.search && !tool.name.toLowerCase().includes(filters.search.toLowerCase()) && 
        !tool.nameAr.includes(filters.search)) return false;
    if (filters.category && !tool.category.toLowerCase().includes(filters.category)) return false;
    if (filters.pricing && tool.pricing !== filters.pricing) return false;
    if (filters.arabicSupport !== null && tool.arabicSupport !== filters.arabicSupport) return false;
    if (filters.country && tool.countryCode !== filters.country) return false;
    return true;
  });

  const sortedTools = [...filteredTools].sort((a, b) => {
    switch (filters.sortBy) {
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        const nameA = language === 'ar' ? a.nameAr : a.name;
        const nameB = language === 'ar' ? b.nameAr : b.name;
        return nameA.localeCompare(nameB);
      case 'popular':
        return b.rating * Math.random() - a.rating * Math.random(); // Mock popularity
      case 'latest':
      default:
        return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
    }
  });

  const featuredTools = aiTools.filter(tool => tool.featured).slice(0, 6);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      
      {/* Main Content */}
      <main className="container mx-auto px-4 py-12">
        {/* Search Section */}
        <section className="mb-12">
          <Card className="ai-card">
            <CardContent className="p-6">
              <form onSubmit={handleSearch} className="flex gap-4">
                <div className="flex-1">
                  <Input
                    type="text"
                    placeholder={t('search.placeholder')}
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="h-12 text-lg"
                  />
                </div>
                <Button type="submit" size="lg" className="btn-ai-primary px-8">
                  <Search className="h-5 w-5 mr-2" />
                  {t('search.button')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </section>

        {/* Categories Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">
              {t('filter.category')}
            </h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Card 
                key={category.id}
                className="ai-card cursor-pointer hover:scale-105 transition-all duration-300"
                onClick={() => setFilters({ ...filters, category: category.slug })}
              >
                <CardContent className="p-4 text-center">
                  <div className="text-2xl mb-2" style={{ color: category.color }}>
                    ✨
                  </div>
                  <h3 className="font-medium text-sm mb-1">
                    {language === 'ar' ? category.nameAr : category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    {category.count} {language === 'ar' ? 'أداة' : 'tools'}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Tools Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-primary" />
              {t('section.featured_tools')}
            </h2>
            <Button variant="outline" className="flex items-center gap-2">
              {t('section.view_all')}
              <ArrowIcon className="h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTools.map((tool) => (
              <ToolCard key={tool.id} tool={tool} />
            ))}
          </div>
        </section>

        {/* Tools Grid with Filters */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-primary" />
              {t('section.latest_tools')}
            </h2>
            <div className="text-sm text-muted-foreground">
              {sortedTools.length} {language === 'ar' ? 'أداة' : 'tools found'}
            </div>
          </div>

          <div className="flex gap-8">
            {/* Filters Sidebar */}
            <div className="hidden lg:block w-80 flex-shrink-0">
              <FilterSidebar
                filters={filters}
                onFiltersChange={setFilters}
                onClearFilters={clearFilters}
                className="sticky top-24"
              />
            </div>

            {/* Tools Grid */}
            <div className="flex-1">
              {sortedTools.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {sortedTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              ) : (
                <Card className="ai-card p-12 text-center">
                  <div className="text-muted-foreground mb-4">
                    <Search className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <h3 className="text-lg font-medium mb-2">
                      {language === 'ar' ? 'لا توجد نتائج' : 'No results found'}
                    </h3>
                    <p>
                      {language === 'ar' 
                        ? 'جرب تغيير معايير البحث أو المرشحات'
                        : 'Try adjusting your search criteria or filters'
                      }
                    </p>
                  </div>
                  <Button onClick={clearFilters} variant="outline">
                    {language === 'ar' ? 'مسح جميع المرشحات' : 'Clear all filters'}
                  </Button>
                </Card>
              )}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Index;
