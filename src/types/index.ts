// AI Hub Platform Types

export interface AITool {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  category: string;
  categoryAr: string;
  website: string;
  logo: string;
  pricing: 'free' | 'freemium' | 'paid';
  arabicSupport: boolean;
  rating: number;
  country: string;
  countryCode: string;
  tags: string[];
  tagsAr: string[];
  featured: boolean;
  dateAdded: string;
  lastUpdated: string;
}

export interface AIModel {
  id: string;
  name: string;
  nameAr: string;
  provider: string;
  providerAr: string;
  description: string;
  descriptionAr: string;
  category: string;
  categoryAr: string;
  modelType: 'text' | 'image' | 'audio' | 'video' | 'multimodal';
  website: string;
  apiUrl?: string;
  pricing: 'free' | 'freemium' | 'paid';
  rating: number;
  featured: boolean;
  dateAdded: string;
}

export interface AIArticle {
  id: string;
  title: string;
  titleAr: string;
  excerpt: string;
  excerptAr: string;
  content: string;
  contentAr: string;
  author: string;
  authorAr: string;
  image: string;
  category: string;
  categoryAr: string;
  tags: string[];
  tagsAr: string[];
  published: boolean;
  featured: boolean;
  datePublished: string;
  readingTime: number;
}

export interface AINews {
  id: string;
  title: string;
  titleAr: string;
  summary: string;
  summaryAr: string;
  source: string;
  sourceUrl: string;
  image: string;
  category: string;
  categoryAr: string;
  tags: string[];
  tagsAr: string[];
  datePublished: string;
  trending: boolean;
}

export interface AIVideo {
  id: string;
  title: string;
  titleAr: string;
  description: string;
  descriptionAr: string;
  youtubeUrl: string;
  thumbnail: string;
  duration: number;
  category: string;
  categoryAr: string;
  tags: string[];
  tagsAr: string[];
  featured: boolean;
  dateAdded: string;
  views: number;
}

export interface Category {
  id: string;
  name: string;
  nameAr: string;
  slug: string;
  icon: string;
  color: string;
  description: string;
  descriptionAr: string;
  count: number;
}

export interface FilterOptions {
  search: string;
  category: string;
  pricing: string;
  arabicSupport: boolean | null;
  country: string;
  sortBy: 'latest' | 'rating' | 'name' | 'popular';
  language: 'ar' | 'en';
}

export interface DashboardStats {
  totalTools: number;
  totalModels: number;
  totalArticles: number;
  totalNews: number;
  totalVideos: number;
  totalUsers: number;
  monthlyGrowth: number;
  topCategories: { name: string; count: number }[];
}