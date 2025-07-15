import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, Globe, Search } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import aiHubLogo from '@/assets/ai-hub-logo.png';

const Header = () => {
  const { language, setLanguage, isRTL, t } = useLanguage();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { key: 'home', href: '/' },
    { key: 'tools', href: '/tools' },
    { key: 'models', href: '/models' },
    { key: 'articles', href: '/articles' },
    { key: 'news', href: '/news' },
    { key: 'videos', href: '/videos' },
    { key: 'agents', href: '/agents' },
    { key: 'about', href: '/about' },
    { key: 'contact', href: '/contact' },
  ];

  const toggleLanguage = () => {
    setLanguage(language === 'ar' ? 'en' : 'ar');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <img 
              src={aiHubLogo} 
              alt="AI HUB Logo" 
              className="h-8 w-auto"
            />
            <div className="flex flex-col">
              <span className="text-xl font-bold ai-gradient-text">
                {language === 'ar' ? 'مركز الذكاء الاصطناعي' : 'AI HUB'}
              </span>
              <span className="text-xs text-muted-foreground">
                {language === 'ar' ? 'المرجع العربي للذكاء الاصطناعي' : 'Arabic AI Reference'}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            {navigation.map((item) => (
              <Link
                key={item.key}
                to={item.href}
                className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors relative group"
              >
                {t(`nav.${item.key}`)}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all group-hover:w-full"></span>
              </Link>
            ))}
          </nav>

          {/* Right Side Actions */}
          <div className="flex items-center gap-3">
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleLanguage}
              className="flex items-center gap-2"
            >
              <Globe className="h-4 w-4" />
              <span className="text-sm font-medium">
                {language === 'ar' ? 'EN' : 'العربية'}
              </span>
            </Button>

            {/* Search Button */}
            <Button variant="ghost" size="sm" className="hidden sm:flex">
              <Search className="h-4 w-4" />
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="sm">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent 
                side={isRTL ? "left" : "right"} 
                className="w-[300px] sm:w-[400px]"
              >
                <div className="flex flex-col gap-4 mt-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-border">
                    <img 
                      src={aiHubLogo} 
                      alt="AI HUB Logo" 
                      className="h-8 w-auto"
                    />
                    <div>
                      <h2 className="font-bold text-lg">
                        {language === 'ar' ? 'مركز الذكاء الاصطناعي' : 'AI HUB'}
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {language === 'ar' ? 'المرجع العربي للذكاء الاصطناعي' : 'Arabic AI Reference'}
                      </p>
                    </div>
                  </div>

                  <nav className="flex flex-col gap-3">
                    {navigation.map((item) => (
                      <Link
                        key={item.key}
                        to={item.href}
                        onClick={() => setIsMenuOpen(false)}
                        className="text-lg font-medium text-foreground hover:text-primary transition-colors p-2 rounded-lg hover:bg-muted"
                      >
                        {t(`nav.${item.key}`)}
                      </Link>
                    ))}
                  </nav>

                  <div className="pt-4 border-t border-border">
                    <Button
                      variant="outline"
                      onClick={toggleLanguage}
                      className="w-full justify-start gap-2"
                    >
                      <Globe className="h-4 w-4" />
                      {language === 'ar' ? 'Switch to English' : 'التبديل للعربية'}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;