import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'ar' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  isRTL: boolean;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations = {
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.tools': 'أدوات الذكاء الاصطناعي',
    'nav.models': 'نماذج الذكاء الاصطناعي',
    'nav.articles': 'المقالات',
    'nav.news': 'الأخبار',
    'nav.videos': 'الفيديوهات',
    'nav.agents': 'الوكلاء',
    'nav.about': 'من نحن',
    'nav.contact': 'اتصل بنا',
    'nav.join': 'انضم إلينا',

    // Hero Section
    'hero.title': 'مركز الذكاء الاصطناعي العربي',
    'hero.subtitle': 'أكبر دليل عربي شامل لأدوات ونماذج الذكاء الاصطناعي',
    'hero.description': 'اكتشف أحدث أدوات الذكاء الاصطناعي، تابع آخر الأخبار والمقالات، وتعلم كيفية استخدام التقنيات الحديثة لتطوير عملك ومشاريعك',
    'hero.cta': 'استكشف الأدوات',
    'hero.stats.tools': 'أداة ذكية',
    'hero.stats.models': 'نموذج ذكي',
    'hero.stats.articles': 'مقال متخصص',

    // Search & Filters
    'search.placeholder': 'ابحث عن أدوات الذكاء الاصطناعي...',
    'search.button': 'بحث',
    'filter.category': 'الفئة',
    'filter.all': 'الكل',
    'filter.pricing': 'نوع الاشتراك',
    'filter.free': 'مجاني',
    'filter.freemium': 'مجاني جزئي',
    'filter.paid': 'مدفوع',
    'filter.arabic_support': 'دعم العربية',
    'filter.country': 'الدولة',
    'filter.sort': 'ترتيب حسب',
    'filter.sort.latest': 'الأحدث',
    'filter.sort.rating': 'التقييم',
    'filter.sort.name': 'الاسم',
    'filter.sort.popular': 'الأكثر شعبية',

    // Cards & Components
    'card.visit': 'زيارة الموقع',
    'card.details': 'تفاصيل أكثر',
    'card.rating': 'تقييم',
    'card.free': 'مجاني',
    'card.paid': 'مدفوع',
    'card.freemium': 'مجاني جزئي',
    'card.arabic_support': 'يدعم العربية',
    'card.added': 'تاريخ الإضافة',

    // Sections
    'section.featured_tools': 'الأدوات المميزة',
    'section.latest_tools': 'أحدث الأدوات',
    'section.ai_models': 'نماذج الذكاء الاصطناعي',
    'section.trending_videos': 'الفيديوهات الرائجة',
    'section.latest_articles': 'أحدث المقالات',
    'section.latest_news': 'آخر الأخبار',
    'section.view_all': 'عرض الكل',

    // Dashboard
    'dashboard.title': 'لوحة التحكم',
    'dashboard.overview': 'نظرة عامة',
    'dashboard.tools': 'إدارة الأدوات',
    'dashboard.models': 'إدارة النماذج',
    'dashboard.articles': 'إدارة المقالات',
    'dashboard.news': 'إدارة الأخبار',
    'dashboard.videos': 'إدارة الفيديوهات',
    'dashboard.users': 'إدارة المستخدمين',
    'dashboard.settings': 'الإعدادات',

    // Common
    'common.loading': 'جاري التحميل...',
    'common.error': 'حدث خطأ',
    'common.success': 'تم بنجاح',
    'common.save': 'حفظ',
    'common.cancel': 'إلغاء',
    'common.edit': 'تعديل',
    'common.delete': 'حذف',
    'common.add': 'إضافة',
    'common.search': 'بحث',
    'common.filter': 'فلترة',
    'common.close': 'إغلاق',
    'common.back': 'رجوع',
    'common.next': 'التالي',
    'common.previous': 'السابق',
  },
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.tools': 'AI Tools',
    'nav.models': 'AI Models',
    'nav.articles': 'Articles',
    'nav.news': 'News',
    'nav.videos': 'Videos',
    'nav.agents': 'AI Agents',
    'nav.about': 'About Us',
    'nav.contact': 'Contact Us',
    'nav.join': 'Join Us',

    // Hero Section
    'hero.title': 'Arabic AI Hub',
    'hero.subtitle': 'The largest comprehensive Arabic guide to AI tools and models',
    'hero.description': 'Discover the latest AI tools, follow the latest news and articles, and learn how to use modern technologies to develop your business and projects',
    'hero.cta': 'Explore Tools',
    'hero.stats.tools': 'AI Tools',
    'hero.stats.models': 'AI Models',
    'hero.stats.articles': 'Expert Articles',

    // Search & Filters
    'search.placeholder': 'Search for AI tools...',
    'search.button': 'Search',
    'filter.category': 'Category',
    'filter.all': 'All',
    'filter.pricing': 'Pricing',
    'filter.free': 'Free',
    'filter.freemium': 'Freemium',
    'filter.paid': 'Paid',
    'filter.arabic_support': 'Arabic Support',
    'filter.country': 'Country',
    'filter.sort': 'Sort by',
    'filter.sort.latest': 'Latest',
    'filter.sort.rating': 'Rating',
    'filter.sort.name': 'Name',
    'filter.sort.popular': 'Popular',

    // Cards & Components
    'card.visit': 'Visit Website',
    'card.details': 'More Details',
    'card.rating': 'Rating',
    'card.free': 'Free',
    'card.paid': 'Paid',
    'card.freemium': 'Freemium',
    'card.arabic_support': 'Arabic Support',
    'card.added': 'Date Added',

    // Sections
    'section.featured_tools': 'Featured Tools',
    'section.latest_tools': 'Latest Tools',
    'section.ai_models': 'AI Models',
    'section.trending_videos': 'Trending Videos',
    'section.latest_articles': 'Latest Articles',
    'section.latest_news': 'Latest News',
    'section.view_all': 'View All',

    // Dashboard
    'dashboard.title': 'Dashboard',
    'dashboard.overview': 'Overview',
    'dashboard.tools': 'Manage Tools',
    'dashboard.models': 'Manage Models',
    'dashboard.articles': 'Manage Articles',
    'dashboard.news': 'Manage News',
    'dashboard.videos': 'Manage Videos',
    'dashboard.users': 'Manage Users',
    'dashboard.settings': 'Settings',

    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.success': 'Success',
    'common.save': 'Save',
    'common.cancel': 'Cancel',
    'common.edit': 'Edit',
    'common.delete': 'Delete',
    'common.add': 'Add',
    'common.search': 'Search',
    'common.filter': 'Filter',
    'common.close': 'Close',
    'common.back': 'Back',
    'common.next': 'Next',
    'common.previous': 'Previous',
  }
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    // Load saved language from localStorage
    const savedLanguage = localStorage.getItem('ai-hub-language') as Language;
    if (savedLanguage && (savedLanguage === 'ar' || savedLanguage === 'en')) {
      setLanguage(savedLanguage);
    }
  }, []);

  useEffect(() => {
    // Save language to localStorage
    localStorage.setItem('ai-hub-language', language);
    
    // Update document direction and lang
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    
    // Update body class for styling
    document.body.className = language === 'ar' ? 'font-arabic' : '';
  }, [language]);

  const isRTL = language === 'ar';

  const t = (key: string, fallback?: string): string => {
    const translation = translations[language][key as keyof typeof translations[typeof language]];
    return translation || fallback || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, isRTL, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};