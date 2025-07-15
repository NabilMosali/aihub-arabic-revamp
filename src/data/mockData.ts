import { AITool, AIModel, AIArticle, AINews, AIVideo, Category } from '@/types';

export const categories: Category[] = [
  {
    id: '1',
    name: 'Text & Writing',
    nameAr: 'النصوص والكتابة',
    slug: 'text-writing',
    icon: 'PenTool',
    color: '#8B5CF6',
    description: 'AI tools for writing, editing, and text generation',
    descriptionAr: 'أدوات الذكاء الاصطناعي للكتابة والتحرير وتوليد النصوص',
    count: 45
  },
  {
    id: '2',
    name: 'Image Generation',
    nameAr: 'إنشاء الصور',
    slug: 'image-generation',
    icon: 'Image',
    color: '#06B6D4',
    description: 'Create and edit images with AI',
    descriptionAr: 'إنشاء وتحرير الصور باستخدام الذكاء الاصطناعي',
    count: 38
  },
  {
    id: '3',
    name: 'Video Creation',
    nameAr: 'إنشاء الفيديو',
    slug: 'video-creation',
    icon: 'Video',
    color: '#F59E0B',
    description: 'Video generation and editing tools',
    descriptionAr: 'أدوات توليد وتحرير الفيديو',
    count: 22
  },
  {
    id: '4',
    name: 'Voice & Audio',
    nameAr: 'الصوت والصوتيات',
    slug: 'voice-audio',
    icon: 'Mic',
    color: '#10B981',
    description: 'Text-to-speech and audio processing',
    descriptionAr: 'تحويل النص إلى كلام ومعالجة الصوتيات',
    count: 31
  },
  {
    id: '5',
    name: 'Business & Productivity',
    nameAr: 'الأعمال والإنتاجية',
    slug: 'business-productivity',
    icon: 'Briefcase',
    color: '#EF4444',
    description: 'AI tools for business and productivity',
    descriptionAr: 'أدوات الذكاء الاصطناعي للأعمال والإنتاجية',
    count: 67
  },
  {
    id: '6',
    name: 'Education & Learning',
    nameAr: 'التعليم والتعلم',
    slug: 'education-learning',
    icon: 'GraduationCap',
    color: '#8B5CF6',
    description: 'Educational AI tools and learning platforms',
    descriptionAr: 'أدوات التعليم والمنصات التعليمية للذكاء الاصطناعي',
    count: 29
  }
];

export const aiTools: AITool[] = [
  {
    id: '1',
    name: 'ChatGPT',
    nameAr: 'تشات جي بي تي',
    description: 'Advanced conversational AI assistant for various tasks',
    descriptionAr: 'مساعد ذكي متقدم للمحادثة والمهام المختلفة',
    category: 'Text & Writing',
    categoryAr: 'النصوص والكتابة',
    website: 'https://chat.openai.com',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
    pricing: 'freemium',
    arabicSupport: true,
    rating: 4.8,
    country: 'United States',
    countryCode: 'US',
    tags: ['chatbot', 'writing', 'coding', 'analysis'],
    tagsAr: ['شات بوت', 'كتابة', 'برمجة', 'تحليل'],
    featured: true,
    dateAdded: '2025-01-15',
    lastUpdated: '2025-01-15'
  },
  {
    id: '2',
    name: 'Midjourney',
    nameAr: 'ميدجورني',
    description: 'AI-powered image generation from text descriptions',
    descriptionAr: 'توليد الصور بالذكاء الاصطناعي من الوصف النصي',
    category: 'Image Generation',
    categoryAr: 'إنشاء الصور',
    website: 'https://midjourney.com',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/midjourney.svg',
    pricing: 'paid',
    arabicSupport: false,
    rating: 4.7,
    country: 'United States',
    countryCode: 'US',
    tags: ['image generation', 'art', 'creative'],
    tagsAr: ['توليد الصور', 'فن', 'إبداع'],
    featured: true,
    dateAdded: '2025-01-15',
    lastUpdated: '2025-01-15'
  },
  {
    id: '3',
    name: 'Jasper AI',
    nameAr: 'جاسبر للذكاء الاصطناعي',
    description: 'AI content creation platform for marketing and business',
    descriptionAr: 'منصة إنشاء المحتوى بالذكاء الاصطناعي للتسويق والأعمال',
    category: 'Business & Productivity',
    categoryAr: 'الأعمال والإنتاجية',
    website: 'https://jasper.ai',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/jasper.svg',
    pricing: 'paid',
    arabicSupport: true,
    rating: 4.5,
    country: 'United States',
    countryCode: 'US',
    tags: ['marketing', 'content creation', 'copywriting'],
    tagsAr: ['تسويق', 'إنشاء المحتوى', 'كتابة الإعلانات'],
    featured: false,
    dateAdded: '2025-01-15',
    lastUpdated: '2025-01-15'
  },
  {
    id: '4',
    name: 'Eleven Labs',
    nameAr: 'ايليفن لابز',
    description: 'Advanced text-to-speech with realistic voice cloning',
    descriptionAr: 'تحويل النص إلى كلام متقدم مع استنساخ الأصوات الواقعية',
    category: 'Voice & Audio',
    categoryAr: 'الصوت والصوتيات',
    website: 'https://elevenlabs.io',
    logo: 'https://elevenlabs.io/favicon.ico',
    pricing: 'freemium',
    arabicSupport: true,
    rating: 4.6,
    country: 'United Kingdom',
    countryCode: 'GB',
    tags: ['text-to-speech', 'voice cloning', 'audio'],
    tagsAr: ['تحويل النص لكلام', 'استنساخ الصوت', 'صوتيات'],
    featured: true,
    dateAdded: '2025-01-15',
    lastUpdated: '2025-01-15'
  },
  {
    id: '5',
    name: 'Runway ML',
    nameAr: 'رن واي ام ال',
    description: 'AI-powered video generation and editing platform',
    descriptionAr: 'منصة توليد وتحرير الفيديو بالذكاء الاصطناعي',
    category: 'Video Creation',
    categoryAr: 'إنشاء الفيديو',
    website: 'https://runwayml.com',
    logo: 'https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/runway.svg',
    pricing: 'freemium',
    arabicSupport: false,
    rating: 4.4,
    country: 'United States',
    countryCode: 'US',
    tags: ['video generation', 'video editing', 'AI effects'],
    tagsAr: ['توليد الفيديو', 'تحرير الفيديو', 'تأثيرات ذكية'],
    featured: false,
    dateAdded: '2025-01-15',
    lastUpdated: '2025-01-15'
  },
  {
    id: '6',
    name: 'Perplexity AI',
    nameAr: 'بربلكسيتي للذكاء الاصطناعي',
    description: 'AI-powered search engine with conversational interface',
    descriptionAr: 'محرك بحث مدعوم بالذكاء الاصطناعي مع واجهة محادثة',
    category: 'Text & Writing',
    categoryAr: 'النصوص والكتابة',
    website: 'https://perplexity.ai',
    logo: 'https://perplexity.ai/favicon.ico',
    pricing: 'freemium',
    arabicSupport: true,
    rating: 4.3,
    country: 'United States',
    countryCode: 'US',
    tags: ['search', 'research', 'ai assistant'],
    tagsAr: ['بحث', 'بحث علمي', 'مساعد ذكي'],
    featured: true,
    dateAdded: '2025-01-15',
    lastUpdated: '2025-01-15'
  }
];

export const aiModels: AIModel[] = [
  {
    id: '1',
    name: 'GPT-4',
    nameAr: 'جي بي تي-4',
    provider: 'OpenAI',
    providerAr: 'أوبن ايه آي',
    description: 'Advanced language model for text generation and analysis',
    descriptionAr: 'نموذج لغوي متقدم لتوليد النصوص والتحليل',
    category: 'Language Models',
    categoryAr: 'النماذج اللغوية',
    modelType: 'text',
    website: 'https://openai.com/gpt-4',
    apiUrl: 'https://api.openai.com/v1/chat/completions',
    pricing: 'paid',
    rating: 4.8,
    featured: true,
    dateAdded: '2025-01-15'
  },
  {
    id: '2',
    name: 'DALL-E 3',
    nameAr: 'دال-إي 3',
    provider: 'OpenAI',
    providerAr: 'أوبن ايه آي',
    description: 'Advanced image generation from text descriptions',
    descriptionAr: 'توليد متقدم للصور من الوصف النصي',
    category: 'Image Generation',
    categoryAr: 'توليد الصور',
    modelType: 'image',
    website: 'https://openai.com/dall-e-3',
    pricing: 'paid',
    rating: 4.7,
    featured: true,
    dateAdded: '2025-01-15'
  }
];

export const aiArticles: AIArticle[] = [
  {
    id: '1',
    title: 'The Future of AI in Arabic Content Creation',
    titleAr: 'مستقبل الذكاء الاصطناعي في إنشاء المحتوى العربي',
    excerpt: 'Exploring how AI is revolutionizing Arabic content creation and localization',
    excerptAr: 'استكشاف كيف يثور الذكاء الاصطناعي في إنشاء المحتوى العربي والتوطين',
    content: 'Full article content here...',
    contentAr: 'محتوى المقال الكامل هنا...',
    author: 'Ahmed Al-Rashid',
    authorAr: 'أحمد الراشد',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
    category: 'Technology',
    categoryAr: 'التكنولوجيا',
    tags: ['AI', 'Arabic', 'Content Creation'],
    tagsAr: ['ذكاء اصطناعي', 'عربي', 'إنشاء المحتوى'],
    published: true,
    featured: true,
    datePublished: '2025-01-15',
    readingTime: 8
  }
];

export const aiNews: AINews[] = [
  {
    id: '1',
    title: 'OpenAI Launches GPT-4 Turbo with Enhanced Arabic Support',
    titleAr: 'أوبن ايه آي تطلق جي بي تي-4 توربو مع دعم محسن للعربية',
    summary: 'OpenAI announces major improvements to Arabic language processing',
    summaryAr: 'أوبن ايه آي تعلن عن تحسينات كبيرة في معالجة اللغة العربية',
    source: 'TechCrunch',
    sourceUrl: 'https://techcrunch.com',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600',
    category: 'AI News',
    categoryAr: 'أخبار الذكاء الاصطناعي',
    tags: ['OpenAI', 'GPT-4', 'Arabic'],
    tagsAr: ['أوبن ايه آي', 'جي بي تي-4', 'عربي'],
    datePublished: '2025-01-15',
    trending: true
  }
];

export const aiVideos: AIVideo[] = [
  {
    id: '1',
    title: 'Introduction to ChatGPT for Arabic Users',
    titleAr: 'مقدمة في استخدام تشات جي بي تي للمستخدمين العرب',
    description: 'Complete guide to using ChatGPT effectively in Arabic',
    descriptionAr: 'دليل شامل لاستخدام تشات جي بي تي بفعالية باللغة العربية',
    youtubeUrl: 'https://youtube.com/watch?v=example',
    thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=480',
    duration: 720, // 12 minutes in seconds
    category: 'Tutorials',
    categoryAr: 'دروس تعليمية',
    tags: ['ChatGPT', 'Tutorial', 'Arabic'],
    tagsAr: ['تشات جي بي تي', 'درس', 'عربي'],
    featured: true,
    dateAdded: '2025-01-15',
    views: 15420
  }
];

export const countries = [
  { code: 'US', name: 'United States', nameAr: 'الولايات المتحدة', flag: '🇺🇸' },
  { code: 'GB', name: 'United Kingdom', nameAr: 'المملكة المتحدة', flag: '🇬🇧' },
  { code: 'CA', name: 'Canada', nameAr: 'كندا', flag: '🇨🇦' },
  { code: 'DE', name: 'Germany', nameAr: 'ألمانيا', flag: '🇩🇪' },
  { code: 'FR', name: 'France', nameAr: 'فرنسا', flag: '🇫🇷' },
  { code: 'CN', name: 'China', nameAr: 'الصين', flag: '🇨🇳' },
  { code: 'JP', name: 'Japan', nameAr: 'اليابان', flag: '🇯🇵' },
  { code: 'KR', name: 'South Korea', nameAr: 'كوريا الجنوبية', flag: '🇰🇷' },
  { code: 'IN', name: 'India', nameAr: 'الهند', flag: '🇮🇳' },
  { code: 'AU', name: 'Australia', nameAr: 'أستراليا', flag: '🇦🇺' },
  { code: 'AE', name: 'United Arab Emirates', nameAr: 'الإمارات العربية المتحدة', flag: '🇦🇪' },
  { code: 'SA', name: 'Saudi Arabia', nameAr: 'المملكة العربية السعودية', flag: '🇸🇦' },
  { code: 'EG', name: 'Egypt', nameAr: 'مصر', flag: '🇪🇬' },
  { code: 'JO', name: 'Jordan', nameAr: 'الأردن', flag: '🇯🇴' },
  { code: 'LB', name: 'Lebanon', nameAr: 'لبنان', flag: '🇱🇧' }
];