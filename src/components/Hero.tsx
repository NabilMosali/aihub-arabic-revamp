import React from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { ArrowLeft, ArrowRight, Sparkles, Database, BookOpen } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const { language, isRTL, t } = useLanguage();

  const stats = [
    { 
      key: 'tools', 
      value: '1,200+', 
      icon: Sparkles,
      color: 'text-purple-400'
    },
    { 
      key: 'models', 
      value: '500+', 
      icon: Database,
      color: 'text-blue-400'
    },
    { 
      key: 'articles', 
      value: '300+', 
      icon: BookOpen,
      color: 'text-green-400'
    }
  ];

  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center ai-gradient-bg overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          {/* Main Title */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="ai-gradient-text">
              {t('hero.title')}
            </span>
          </h1>

          {/* Subtitle */}
          <h2 className="text-xl md:text-2xl lg:text-3xl font-semibold text-foreground/90 mb-6">
            {t('hero.subtitle')}
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            {t('hero.description')}
          </p>

          {/* CTA Button */}
          <div className="mb-16">
            <Button 
              size="lg" 
              className="btn-ai-primary text-lg px-8 py-6 animate-glow-pulse"
            >
              {t('hero.cta')}
              <ArrowIcon className="h-5 w-5 ml-2" />
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {stats.map((stat) => {
              const IconComponent = stat.icon;
              return (
                <Card 
                  key={stat.key}
                  className="ai-card p-6 text-center group hover:scale-105 transition-all duration-300"
                >
                  <div className="flex items-center justify-center mb-4">
                    <div className={`p-3 rounded-full bg-muted/50 ${stat.color} group-hover:scale-110 transition-transform`}>
                      <IconComponent className="h-8 w-8" />
                    </div>
                  </div>
                  <div className="text-3xl font-bold text-foreground mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-medium">
                    {t(`hero.stats.${stat.key}`)}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-primary rounded-full animate-ping"></div>
        <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-accent rounded-full animate-ping delay-500"></div>
        <div className="absolute top-1/2 left-3/4 w-1.5 h-1.5 bg-primary-glow rounded-full animate-ping delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-accent rounded-full animate-ping delay-1500"></div>
      </div>
    </section>
  );
};

export default Hero;