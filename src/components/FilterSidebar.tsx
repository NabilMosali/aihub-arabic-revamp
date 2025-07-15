import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { X, Filter } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { FilterOptions } from '@/types';
import { categories, countries } from '@/data/mockData';

interface FilterSidebarProps {
  filters: FilterOptions;
  onFiltersChange: (filters: FilterOptions) => void;
  onClearFilters: () => void;
  className?: string;
}

const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onFiltersChange,
  onClearFilters,
  className = ''
}) => {
  const { language, t } = useLanguage();

  const handleFilterChange = (key: keyof FilterOptions, value: any) => {
    onFiltersChange({
      ...filters,
      [key]: value
    });
  };

  const pricingOptions = [
    { value: '', label: t('filter.all') },
    { value: 'free', label: t('filter.free') },
    { value: 'freemium', label: t('filter.freemium') },
    { value: 'paid', label: t('filter.paid') }
  ];

  const sortOptions = [
    { value: 'latest', label: t('filter.sort.latest') },
    { value: 'rating', label: t('filter.sort.rating') },
    { value: 'name', label: t('filter.sort.name') },
    { value: 'popular', label: t('filter.sort.popular') }
  ];

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters.category) count++;
    if (filters.pricing) count++;
    if (filters.arabicSupport !== null) count++;
    if (filters.country) count++;
    return count;
  };

  const activeFiltersCount = getActiveFiltersCount();

  return (
    <Card className={`filter-sidebar ${className}`}>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            <span>{t('common.filter')}</span>
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="text-xs">
                {activeFiltersCount}
              </Badge>
            )}
          </div>
          {activeFiltersCount > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="h-8 w-8 p-0"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Category Filter */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-foreground">
            {t('filter.category')}
          </h4>
          <Select
            value={filters.category}
            onValueChange={(value) => handleFilterChange('category', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder={t('filter.all')} />
            </SelectTrigger>
            <SelectContent className="bg-popover border border-border">
              <SelectItem value="">{t('filter.all')}</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category.id} value={category.slug}>
                  {language === 'ar' ? category.nameAr : category.name}
                  <Badge variant="secondary" className="ml-2 text-xs">
                    {category.count}
                  </Badge>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Pricing Filter */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-foreground">
            {t('filter.pricing')}
          </h4>
          <Select
            value={filters.pricing}
            onValueChange={(value) => handleFilterChange('pricing', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder={t('filter.all')} />
            </SelectTrigger>
            <SelectContent className="bg-popover border border-border">
              {pricingOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Arabic Support Filter */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-foreground">
            {t('filter.arabic_support')}
          </h4>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="arabic-support"
              checked={filters.arabicSupport === true}
              onCheckedChange={(checked) => 
                handleFilterChange('arabicSupport', checked ? true : null)
              }
            />
            <label
              htmlFor="arabic-support"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              {t('filter.arabic_support')}
            </label>
          </div>
        </div>

        <Separator />

        {/* Country Filter */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-foreground">
            {t('filter.country')}
          </h4>
          <Select
            value={filters.country}
            onValueChange={(value) => handleFilterChange('country', value)}
          >
            <SelectTrigger>
              <SelectValue placeholder={t('filter.all')} />
            </SelectTrigger>
            <SelectContent className="bg-popover border border-border max-h-60">
              <SelectItem value="">{t('filter.all')}</SelectItem>
              {countries.map((country) => (
                <SelectItem key={country.code} value={country.code}>
                  <div className="flex items-center gap-2">
                    <span>{country.flag}</span>
                    <span>{language === 'ar' ? country.nameAr : country.name}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Separator />

        {/* Sort Filter */}
        <div className="space-y-3">
          <h4 className="font-medium text-sm text-foreground">
            {t('filter.sort')}
          </h4>
          <Select
            value={filters.sortBy}
            onValueChange={(value) => handleFilterChange('sortBy', value as FilterOptions['sortBy'])}
          >
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-popover border border-border">
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Clear All Button */}
        {activeFiltersCount > 0 && (
          <>
            <Separator />
            <Button
              variant="outline"
              onClick={onClearFilters}
              className="w-full"
            >
              {t('common.clear')} ({activeFiltersCount})
            </Button>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default FilterSidebar;