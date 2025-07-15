import React from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ExternalLink, Calendar, Globe } from 'lucide-react';
import { AITool } from '@/types';
import { useLanguage } from '@/contexts/LanguageContext';

interface ToolCardProps {
  tool: AITool;
  className?: string;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, className = '' }) => {
  const { language, t } = useLanguage();

  const getPricingColor = (pricing: string) => {
    switch (pricing) {
      case 'free':
        return 'bg-green-500/10 text-green-400 border-green-500/20';
      case 'freemium':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'paid':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
      default:
        return 'bg-muted text-muted-foreground';
    }
  };

  const getPricingText = (pricing: string) => {
    return t(`card.${pricing}`, pricing);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const name = language === 'ar' ? tool.nameAr : tool.name;
  const description = language === 'ar' ? tool.descriptionAr : tool.description;
  const category = language === 'ar' ? tool.categoryAr : tool.category;
  const tags = language === 'ar' ? tool.tagsAr : tool.tags;

  return (
    <Card className={`tool-card ${className} group relative overflow-hidden`}>
      {/* Featured Badge */}
      {tool.featured && (
        <div className="absolute top-3 right-3 z-10">
          <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 text-white border-0">
            ⭐ {language === 'ar' ? 'مميز' : 'Featured'}
          </Badge>
        </div>
      )}

      <CardContent className="p-6">
        {/* Tool Header */}
        <div className="flex items-start gap-4 mb-4">
          <div className="flex-shrink-0">
            <img
              src={tool.logo}
              alt={`${name} logo`}
              className="w-12 h-12 rounded-lg object-cover border border-border"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.src = `https://via.placeholder.com/48x48/6366f1/ffffff?text=${name[0]}`;
              }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-lg text-foreground mb-1 line-clamp-1">
              {name}
            </h3>
            <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
              {description}
            </p>
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
          </div>
        </div>

        {/* Tool Info */}
        <div className="space-y-3">
          {/* Rating and Country */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{tool.rating}</span>
              <span className="text-xs text-muted-foreground">
                ({t('card.rating')})
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="h-3 w-3 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">
                {tool.countryCode}
              </span>
            </div>
          </div>

          {/* Pricing and Arabic Support */}
          <div className="flex items-center justify-between">
            <Badge className={getPricingColor(tool.pricing)}>
              {getPricingText(tool.pricing)}
            </Badge>
            {tool.arabicSupport && (
              <Badge variant="outline" className="text-xs border-green-500/20 text-green-400">
                {t('card.arabic_support')}
              </Badge>
            )}
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-1">
            {tags.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="text-xs px-2 py-1 bg-muted/50 text-muted-foreground rounded-full"
              >
                {tag}
              </span>
            ))}
            {tags.length > 3 && (
              <span className="text-xs px-2 py-1 bg-muted/50 text-muted-foreground rounded-full">
                +{tags.length - 3}
              </span>
            )}
          </div>

          {/* Date Added */}
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{t('card.added')}: {formatDate(tool.dateAdded)}</span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-6 pt-0">
        <div className="flex gap-2 w-full">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => window.open(tool.website, '_blank')}
          >
            <ExternalLink className="h-4 w-4 mr-2" />
            {t('card.visit')}
          </Button>
          <Button
            variant="default"
            size="sm"
            className="flex-1 btn-ai-primary"
          >
            {t('card.details')}
          </Button>
        </div>
      </CardFooter>

      {/* Hover Effect Overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
    </Card>
  );
};

export default ToolCard;