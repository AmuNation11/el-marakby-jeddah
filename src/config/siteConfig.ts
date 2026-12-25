import rawConfig from '../config.json';

/**
 * ============================================================================
 *  DYNAMIC CONFIG LOADER — reads all restaurant-specific data from:
 *    src/config.json
 * ============================================================================
 */

export interface RestaurantJsonConfig {
  slug: string;
  name: string;
  englishName?: string;
  city: string;
  address: string;
  phone: string;
  rating: string;
  reviews: string;
  currency: string;
  primaryColor: string;
  accentColor: string;
  category: string;
}

export interface ThemeConfig {
  primary: string;
  primaryHover: string;
  primaryForeground: string;
  accent: string;
  accentSoft: string;
  background: string;
  surface: string;
  surfaceAlt: string;
  text: string;
  textMuted: string;
  border: string;
  whatsapp: string;
  whatsappHover: string;
}

export interface ItemOption {
  id: string;
  label: string;
  priceDelta: number;
}

export interface ItemOptionGroup {
  id: string;
  title: string;
  required?: boolean;
  multiSelect?: boolean;
  options: ItemOption[];
}

export interface CatalogItem {
  id: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  compareAtPrice?: number;
  categoryId: string;
  image: string;
  badge?: string;
  featured?: boolean;
  popular?: boolean;
  tags: string[];
  prepTime?: string;
  caloriesOrDuration?: string;
  optionGroups?: ItemOptionGroup[];
}

export interface Category {
  id: string;
  label: string;
  description: string;
}

export interface Review {
  id: string;
  author: string;
  role: string;
  rating: number;
  date: string;
  text: string;
  orderedItem?: string;
  platform: 'Google' | 'Instagram' | 'HungerStation' | 'Direct';
  avatarInitials: string;
}

export interface BusinessHour {
  day: string;
  shortDay: string;
  hours: string;
  isClosed?: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    englishName: string;
    shortName: string;
    tagline: string;
    subTagline: string;
    monogram: string;
    currencySymbol: string;
    currencyPosition: 'prefix' | 'suffix';
    announcement: string;
    isAnnouncementEnabled: boolean;
  };
  theme: ThemeConfig;
  contact: {
    whatsappNumber: string;
    displayPhone: string;
    email: string;
    instagramHandle: string;
    instagramUrl: string;
    defaultBookingMessage: string;
    orderHeading: string;
    orderModes: Array<'استلام من الفرع' | 'توصيل' | 'حجز طاولة'>;
  };
  hero: {
    eyebrow: string;
    headline: string;
    highlightedWord: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    heroImage: string;
    heroImageAlt: string;
    ratingScore: string;
    ratingCount: string;
    floatingCardTitle: string;
    floatingCardSubtitle: string;
    stats: Array<{ value: string; label: string }>;
  };
  trustStrip: Array<{ title: string; subtitle: string; icon: 'flame' | 'clock' | 'sparkles' | 'shield' }>;
  categories: Category[];
  items: CatalogItem[];
  reviewsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    averageRating: string;
    totalReviews: string;
    ctaLabel: string;
    items: Review[];
  };
  location: {
    eyebrow: string;
    title: string;
    city: string;
    addressLine1: string;
    addressLine2: string;
    neighborhood: string;
    landmark: string;
    parkingNote: string;
    mapQueryUrl: string;
    coordinatesLabel: string;
    openLabel: string;
    closedLabel: string;
    serviceRadius: string;
    hours: BusinessHour[];
  };
  footer: {
    blurb: string;
    copyrightOwner: string;
  };
}

function normalizeHex(hex: string, fallback: string): string {
  const clean = (hex || '').trim();
  return /^#[0-9a-fA-F]{6}$/.test(clean) ? clean : fallback;
}

function mixHex(hex: string, target: [number, number, number], ratio: number): string {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const mix = (a: number, c: number) =>
    Math.max(0, Math.min(255, Math.round(a * (1 - ratio) + c * ratio)))
      .toString(16)
      .padStart(2, '0');
  return `#${mix(r, target[0])}${mix(g, target[1])}${mix(b, target[2])}`;
}

function getMonogram(name: string, englishName?: string): string {
  if (englishName && englishName.trim()) {
    const words = englishName.trim().split(/\s+/);
    if (words.length >= 2) return `${words[0][0]}${words[1][0]}`.toUpperCase();
    return englishName.trim().slice(0, 2).toUpperCase();
  }
  const arWords = name.trim().split(/\s+/);
  return arWords[0]?.slice(0, 1) || 'م';
}

const cfg: RestaurantJsonConfig = rawConfig as RestaurantJsonConfig;
const primary = normalizeHex(cfg.primaryColor, '#0B2545');
const accent = normalizeHex(cfg.accentColor, '#C89B3C');
const whatsappDigits = cfg.phone.replace(/[^\d]/g, '');
const slugClean = (cfg.slug || 'restaurant').replace(/[^a-z0-9-]/gi, '').toLowerCase() || 'restaurant';
const city = cfg.city || 'الرياض';
const address = cfg.address || city;
const brandName = cfg.name;
const englishName = cfg.englishName || brandName;
const categoryKey = (cfg.category || 'seafood').toLowerCase();

const categoryCopy =
  categoryKey === 'cafe'
    ? {
        tagline: `قهوة مختصة ومخبوزات طازجة · ${city}`,
        announcement: `عرض الصباح في ${brandName}: اطلب أو احجز طاولتك فوراً عبر الواتساب`,
        headline: 'قهوة مختصة',
        highlightedWord: `وأجواء راقية في ${city}.`,
        description: `نختار أجود محاصيل القهوة المختصة والمخبوزات الطازجة يومياً في ${brandName} — احجز طاولتك أو اطلب مسبقاً عبر الواتساب.`,
        floatingCardTitle: 'تحميص ومخبوزات يومية',
        floatingCardSubtitle: 'إسبريسو مختص، لاتيه بارد وحلويات طازجة طوال اليوم',
        stat2: 'بن مختص 100%',
        ctaBanner: `تخطط لقهوة صباحية أو جلسة في ${city}؟ احجز طاولتك بضغطة واحدة.`,
      }
    : categoryKey === 'gulf'
      ? {
          tagline: `مأكولات خليجية وبحرية أصيلة · ${city}`,
          announcement: `ضيافة ${brandName}: احجز مجلسك أو اطلب الولائم عبر الواتساب`,
          headline: 'أصالة المذاق الخليجي',
          highlightedWord: `في قلب ${city}.`,
          description: `أشهى أطباق المجبوس، المشويات الخليجية، والأسماك الطازجة ببهاراتنا الأصيلة في ${brandName} — اطلب أو احجز طاولتك فوراً عبر الواتساب.`,
          floatingCardTitle: 'طازج على الطريقة الخليجية',
          floatingCardSubtitle: 'توريد يومي طازج وطبخ على الأصول لكل طلب',
          stat2: 'مكونات طازجة 100%',
          ctaBanner: `تخطط لغداء أو عشاء خليجي في ${city}؟ احجز طاولتك بضغطة واحدة.`,
        }
      : {
          tagline: `مأكولات بحرية طازجة يومياً · ${city}`,
          announcement: `عرض الغداء البحري في ${brandName}: خصم خاص على الطبق البحري المشكل عبر الواتساب`,
          headline: 'طازج من البحر',
          highlightedWord: `إلى مائدتك في ${city}.`,
          description: `أسماك طازجة يومياً تُشوى على الفحم، جمبري جامبو بتتبيلاتنا الخاصة، وأرز صيادية أصيل في ${brandName} — اطلب أو احجز طاولتك فوراً عبر الواتساب.`,
          floatingCardTitle: 'صيد اليوم الطازج',
          floatingCardSubtitle: 'ناجل، هامور، سيباس وجمبري جامبو يصل مبرداً كل صباح',
          stat2: 'أسماك طازجة يومياً',
          ctaBanner: `تخطط لغداء أو عشاء بحري في ${city}؟ احجز طاولتك بضغطة واحدة.`,
        };

export const siteConfig: SiteConfig = {
  brand: {
    name: brandName,
    englishName,
    shortName: brandName,
    tagline: categoryCopy.tagline,
    subTagline: categoryCopy.description,
    monogram: getMonogram(brandName, cfg.englishName),
    currencySymbol: cfg.currency || 'ر.س',
    currencyPosition: 'suffix',
    announcement: categoryCopy.announcement,
    isAnnouncementEnabled: true,
  },

  theme: {
    primary,
    primaryHover: mixHex(primary, [0, 0, 0], 0.25),
    primaryForeground: '#FFFFFF',
    accent,
    accentSoft: mixHex(accent, [255, 255, 255], 0.88),
    background: '#F7F9FC',
    surface: '#FFFFFF',
    surfaceAlt: '#EEF3F8',
    text: '#0D1B2A',
    textMuted: '#516175',
    border: '#DCE4EE',
    whatsapp: '#1FA855',
    whatsappHover: '#178B45',
  },

  contact: {
    whatsappNumber: whatsappDigits,
    displayPhone: cfg.phone,
    email: `reservations@${slugClean}.sa`,
    instagramHandle: `@${slugClean.replace(/-/g, '.')}`,
    instagramUrl: 'https://instagram.com',
    defaultBookingMessage: `السلام عليكم ${brandName}، أرغب في حجز طاولة أو الطلب من المنيو.`,
    orderHeading: `طلب جديد — ${brandName} (${city})`,
    orderModes: ['استلام من الفرع', 'توصيل', 'حجز طاولة'],
  },

  hero: {
    eyebrow: `${city} · يومياً من 12:30 ظهراً – 1:00 صباحاً`,
    headline: categoryCopy.headline,
    highlightedWord: categoryCopy.highlightedWord,
    description: categoryCopy.description,
    primaryCta: 'تصفح المنيو',
    secondaryCta: 'احجز عبر الواتساب',
    heroImage: '/images/hero.jpg',
    heroImageAlt: `${brandName} — ${city}`,
    ratingScore: cfg.rating || '4.9',
    ratingCount: `${cfg.reviews || '500'}+ تقييم`,
    floatingCardTitle: categoryCopy.floatingCardTitle,
    floatingCardSubtitle: categoryCopy.floatingCardSubtitle,
    stats: [
      { value: '20 د', label: 'متوسط التجهيز' },
      { value: '100%', label: categoryCopy.stat2 },
      { value: `${cfg.rating || '4.9'}★`, label: `تقييم الضيوف في ${city}` },
    ],
  },

  trustStrip: [
    {
      title: 'جودة طازجة يومياً',
      subtitle: 'توريد صباحي مختار بعناية',
      icon: 'sparkles',
    },
    {
      title: 'شوي على الفحم',
      subtitle: 'نكهة مدخنة وتتبيلة خاصة',
      icon: 'flame',
    },
    {
      title: 'تجهيز وحجز سريع',
      subtitle: 'مباشرة عبر الواتساب بدون تطبيقات',
      icon: 'clock',
    },
    {
      title: 'جلسات عائلية راقية',
      subtitle: 'خصوصية تامة وخدمة ضيافة مميزة',
      icon: 'shield',
    },
  ],

  categories: [
    {
      id: 'all',
      label: 'جميع الأصناف',
      description: 'كافة أطباق الأسماك، الجمبري، الصيادية والمقبلات',
    },
    {
      id: 'platters',
      label: 'الأطباق المشكلة',
      description: 'تشكيلات بحرية فاخرة للأفراد والعائلات',
    },
    {
      id: 'grilled-fish',
      label: 'الأسماك المشوية',
      description: 'سمك طازج مشوي على الفحم أو بالفرن',
    },
    {
      id: 'shrimp',
      label: 'الجمبري والطواجن',
      description: 'جمبري جامبو مشوي، مقلي أو بصلصة الزعفران',
    },
    {
      id: 'rice',
      label: 'الأرز والصيادية',
      description: 'أرز صيادية تقليدي وأرز بالجمبري',
    },
    {
      id: 'sides-drinks',
      label: 'المقبلات والمشروبات',
      description: 'كاليماري، سلطات بحرية وعصائر طازجة',
    },
  ],

  items: [
    {
      id: 'royal-seafood-platter',
      name: `طبق ${brandName} البحري المشكل`,
      shortDescription: 'تشكيلة ملكية من فيليه السيباس، جمبري جامبو مشوي، كاليماري مقرمش وذيل استاكوزا.',
      description:
        'طبقنا الأشهر للمشاركة: يجمع بين فيليه سمك السيباس المشوي، 6 حبات جمبري جامبو بتتبيلة الثوم والزعفران، حلقات كاليماري مقرمشة، وذيل استاكوزا مشوي مع صلصة الزبدة بالليمون والطحينة وأرز صيادية جانبي.',
      price: 189,
      compareAtPrice: 220,
      categoryId: 'platters',
      image: '/images/seafood-platter.jpg',
      badge: 'الأكثر طلباً',
      featured: true,
      popular: true,
      tags: ['للمشاركة', 'الأكثر مبيعاً'],
      prepTime: '22 دقيقة',
      caloriesOrDuration: 'يكفي 2–3 أشخاص',
      optionGroups: [
        {
          id: 'size',
          title: 'حجم الطبق',
          required: true,
          options: [
            { id: 'regular', label: 'ثنائي (شخصين – 3 أشخاص)', priceDelta: 0 },
            { id: 'family', label: 'عائلي كبير (4 – 5 أشخاص)', priceDelta: 110 },
          ],
        },
        {
          id: 'addons',
          title: 'إضافات مميزة',
          multiSelect: true,
          options: [
            { id: 'extra-sayadeya', label: 'صحن أرز صيادية إضافي', priceDelta: 25 },
            { id: 'tahini-set', label: 'تشكيلة سلطات وطحينة', priceDelta: 18 },
          ],
        },
      ],
    },
    {
      id: 'charcoal-najil-fish',
      name: 'سمك ناجل مشوي على الفحم',
      shortDescription: 'سمك ناجل طازج مشوي على الفحم بتتبيلة الليمون والكمون والكزبرة وزيت الزيتون.',
      description:
        'ناجل طازج يُجهّز يومياً ويُشوى على الفحم الهادئ ليحافظ على عصارته، يُحشى بالليمون والكزبرة والثوم ويُقدّم مع صوص الطحينة والليمون المشوي.',
      price: 135,
      categoryId: 'grilled-fish',
      image: '/images/grilled-fish.jpg',
      badge: 'توصية الشيف',
      featured: true,
      popular: true,
      tags: ['طازج يومياً', 'مشوي على الفحم'],
      prepTime: '20 دقيقة',
      caloriesOrDuration: '750 غرام تقريباً',
      optionGroups: [
        {
          id: 'style',
          title: 'طريقة التحضير',
          required: true,
          options: [
            { id: 'charcoal', label: 'مشوي على الفحم (بالليمون والكمون)', priceDelta: 0 },
            { id: 'sanjari', label: 'سنجاري بالفرن (خلطة خضار)', priceDelta: 10 },
            { id: 'radda', label: 'مشوي بالردة على الطريقة التقليدية', priceDelta: 0 },
          ],
        },
        {
          id: 'side',
          title: 'طبق جانبي',
          options: [
            { id: 'sayadeya-side', label: 'أرز صيادية جانبي', priceDelta: 22 },
            { id: 'white-rice', label: 'أرز أبيض بالزعفران', priceDelta: 18 },
          ],
        },
      ],
    },
    {
      id: 'jumbo-grilled-shrimp',
      name: 'جمبري جامبو مشوي بصلصة الزبدة والزعفران',
      shortDescription: 'جمبري جامبو مفتوح ومشوي مع زبدة الثوم والأعشاب ولمسة زعفران فاخرة.',
      description:
        'جمبري جامبو طازج منظف ومفتوح الظهر، مشوي على الصاج الساخن مع زبدة الثوم، البقدونس الطازج، رشة فلفل مجروش وخيوط الزعفران، يُقدم مع الليمون المشوي وخبزنا الساخن.',
      price: 118,
      categoryId: 'shrimp',
      image: '/images/grilled-shrimp.jpg',
      badge: 'نكهة خاصة',
      featured: true,
      popular: true,
      tags: ['خالي من الجلوتين', 'الأكثر مبيعاً'],
      prepTime: '15 دقيقة',
      caloriesOrDuration: '540 سعرة',
      optionGroups: [
        {
          id: 'prep',
          title: 'درجة التتبيلة',
          required: true,
          options: [
            { id: 'garlic-herb', label: 'زبدة الثوم والأعشاب (عادي)', priceDelta: 0 },
            { id: 'spicy-cajun', label: 'تتبيلة بحرية حارة', priceDelta: 0 },
            { id: 'breaded', label: 'مقلي مقرمش بصلصة الترتار', priceDelta: 0 },
          ],
        },
        {
          id: 'portion',
          title: 'الكمية',
          required: true,
          options: [
            { id: 'standard', label: 'طبق فردي (350 غرام)', priceDelta: 0 },
            { id: 'double', label: 'حجم مزدوج (700 غرام)', priceDelta: 95 },
          ],
        },
      ],
    },
    {
      id: 'sayadeya-rice',
      name: 'أرز صيادية أصيل بفيليه السمك',
      shortDescription: 'أرز بسمتي مطهو بالبصل المكرمل والبهارات البحرية مع فيليه سمك مقرمش وصنوبر محمص.',
      description:
        'وصفة الصيادية الساحلية الأصيلة: أرز بسمتي طويل الحبة مطبوخ بمرق السمك الغني والبصل المكرمل والقرفة والكمون، يعلوه فيليه سمك طري محمر وبصل مقرمش وصنوبر محمص.',
      price: 68,
      categoryId: 'rice',
      image: '/images/sayadeya-rice.jpg',
      badge: 'وصفة أصيلة',
      featured: false,
      popular: true,
      tags: ['تراثي', 'مشبع'],
      prepTime: '15 دقيقة',
      caloriesOrDuration: '680 سعرة',
      optionGroups: [
        {
          id: 'protein',
          title: 'الإضافة على الصيادية',
          required: true,
          options: [
            { id: 'fillet', label: 'فيليه سمك هامور محمر', priceDelta: 0 },
            { id: 'shrimp-top', label: 'جمبري مشوي بدل السمك', priceDelta: 15 },
            { id: 'plain', label: 'أرز صيادية سادة (بدون سمك)', priceDelta: -36 },
          ],
        },
      ],
    },
    {
      id: 'grilled-seabass',
      name: 'سمك سيباس مشوي بالليمون والأعشاب',
      shortDescription: 'سيباس بحري كامل مشوي بصلصة زيت الزيتون والروزماري والثوم المشوي.',
      description:
        'سمك سيباس طازج مشوي بإتقان لقرمشة خفيفة من الخارج ولحم أبيض ناعم من الداخل، متبل بالروزماري والزعتر البري وشرائح الليمون.',
      price: 115,
      categoryId: 'grilled-fish',
      image: '/images/grilled-fish.jpg',
      tags: ['خفيف وصحي', 'مشوي على الفحم'],
      prepTime: '18 دقيقة',
      caloriesOrDuration: '520 سعرة',
    },
    {
      id: 'saffron-shrimp-tagine',
      name: 'طاجن جمبري بالكريمة والزعفران',
      shortDescription: 'طاجن فخار ساخن بقطع الجمبري، الكريمة الغنية، الزعفران والجبن الذائب.',
      description:
        'جمبري طازج مطهو في طاجن فخار مع صوص الكريمة بالثوم والزعفران والفلفل الحلو، يُقدّم ساخناً مع الخبز المحمص أو الأرز الأبيض.',
      price: 124,
      categoryId: 'shrimp',
      image: '/images/grilled-shrimp.jpg',
      badge: 'جديد',
      tags: ['طاجن فخار', 'ساخن'],
      prepTime: '18 دقيقة',
      caloriesOrDuration: '610 سعرة',
    },
    {
      id: 'family-feast-box',
      name: `وليمة ${brandName} العائلية (4 أشخاص)`,
      shortDescription: '2 سمك مشوي + كيلو جمبري مشكل + طبق صيادية عائلي + كاليماري وسلطات.',
      description:
        'مجموعة الضيافة الكاملة للمناسبات والعزائم: سمكتان مشويتان على الفحم، تشكيلة جمبري مشوي ومقلي، صحن كبير أرز صيادية، حلقات كاليماري، طحينة، وسلطة جرجير.',
      price: 395,
      compareAtPrice: 465,
      categoryId: 'platters',
      image: '/images/hero.jpg',
      badge: `وفّر 70 ${cfg.currency || 'ر.س'}`,
      tags: ['للمشاركة', 'عائلي'],
      prepTime: '30 دقيقة',
      caloriesOrDuration: 'يكفي 4–5 أشخاص',
    },
    {
      id: 'crispy-calamari',
      name: 'حلقات كاليماري مقرمشة مع صوص الترتار',
      shortDescription: 'كاليماري طازج بتغليفة ذهبية خفيفة مع صوص الترتار والطحينة والليمون.',
      description:
        'حلقات حبار طازجة متبلة ومقلية حتى القرمشة الذهبية، تُقدّم ساخنة مع صوص الترتار المنزلي وطحينة بالليمون.',
      price: 54,
      categoryId: 'sides-drinks',
      image: '/images/seafood-platter.jpg',
      tags: ['مقبلات', 'مقرمش'],
      prepTime: '10 دقائق',
      caloriesOrDuration: '390 سعرة',
    },
    {
      id: 'lemon-mint-cooler',
      name: 'عصير ليمون بالنعناع المثلج',
      shortDescription: 'ليمون أصفر طازج مع أوراق النعناع الأخضر وثلج مجروش — منعش مع الوجبة.',
      description:
        'مشروبنا المنعش المحضّر فور الطلب من عصير الليمون الطبيعي وأوراق النعناع الطازجة.',
      price: 22,
      categoryId: 'sides-drinks',
      image: '/images/hero.jpg',
      tags: ['طازج', 'نباتي'],
      prepTime: '4 دقائق',
      caloriesOrDuration: '110 سعرة',
    },
  ],

  reviewsSection: {
    eyebrow: `آراء ضيوفنا في ${city}`,
    title: `تقييم ${cfg.rating || '4.9'} نجوم من أكثر من ${cfg.reviews || '500'} ضيفاً`,
    subtitle: 'نحرص على جودة المكونات الطازجة وسرعة الضيافة في كل طلب داخلي أو خارجي.',
    averageRating: cfg.rating || '4.9',
    totalReviews: cfg.reviews || '500',
    ctaLabel: 'احجز طاولتك الآن',
    items: [
      {
        id: 'r1',
        author: 'عبدالله القحطاني',
        role: `ضيف دائم · ${city}`,
        rating: 5,
        date: 'قبل يومين',
        text: `تجربة رائعة في ${brandName} في ${city}. حجزت الطاولة عبر الواتساب في ثوانٍ وكان الاستقبال راقياً والأطباق طازجة جداً.`,
        orderedItem: 'سمك ناجل مشوي على الفحم',
        platform: 'Google',
        avatarInitials: 'ع ق',
      },
      {
        id: 'r2',
        author: 'سارة الدوسري',
        role: 'تقييم موثق',
        rating: 5,
        date: 'قبل أسبوع',
        text: 'طلبنا الطبق المشكل للعائلة، التقديم فاخر، التتبيلة متقنة والخدمة سريعة سواء في المطعم أو الاستلام.',
        orderedItem: `طبق ${brandName} البحري المشكل`,
        platform: 'Google',
        avatarInitials: 'س د',
      },
      {
        id: 'r3',
        author: 'فيصل العتيبي',
        role: 'مرشد محلي',
        rating: 5,
        date: 'قبل أسبوعين',
        text: `من أفضل المطاعم في ${city}. النظافة ممتازة، الأسعار عادلة مقارنة بالجودة، والطلب عبر الواتساب مريح وسريع جداً.`,
        orderedItem: 'جمبري جامبو مشوي بصلصة الزبدة والزعفران',
        platform: 'Instagram',
        avatarInitials: 'ف ع',
      },
    ],
  },

  location: {
    eyebrow: `موقعنا في ${city}`,
    title: `تفضل بزيارتنا في ${address}`,
    city,
    addressLine1: address,
    addressLine2: city,
    neighborhood: `${city}`,
    landmark: `${address} · مدخل مخصص للعائلات والأفراد`,
    parkingNote: 'مواقف سيارات مجانية أمام المطعم + خدمة صف السيارات مساءً',
    mapQueryUrl: `https://maps.google.com/?q=${encodeURIComponent(`${address}, ${city}`)}`,
    coordinatesLabel: city,
    openLabel: 'مفتوح الآن',
    closedLabel: 'مغلق الآن',
    serviceRadius: `توصيل ساخن لجميع أحياء ${city}`,
    hours: [
      { day: 'السبت', shortDay: 'سبت', hours: '12:30 ظهراً – 1:00 صباحاً' },
      { day: 'الأحد', shortDay: 'أحد', hours: '12:30 ظهراً – 12:30 صباحاً' },
      { day: 'الإثنين', shortDay: 'إثنين', hours: '12:30 ظهراً – 12:30 صباحاً' },
      { day: 'الثلاثاء', shortDay: 'ثلاثاء', hours: '12:30 ظهراً – 12:30 صباحاً' },
      { day: 'الأربعاء', shortDay: 'أربعاء', hours: '12:30 ظهراً – 1:00 صباحاً' },
      { day: 'الخميس', shortDay: 'خميس', hours: '12:30 ظهراً – 2:00 صباحاً' },
      { day: 'الجمعة', shortDay: 'جمعة', hours: '1:00 ظهراً – 2:00 صباحاً' },
    ],
  },

  footer: {
    blurb: `${brandName} — وجهتك في ${city} للاستمتاع بأجود الأطباق الطازجة مع حجز وطلب فوري عبر الواتساب.`,
    copyrightOwner: `${brandName} · ${englishName}`,
  },
};

export function formatPrice(amount: number): string {
  const formatted = amount.toFixed(amount % 1 === 0 ? 0 : 2);
  return siteConfig.brand.currencyPosition === 'prefix'
    ? `${siteConfig.brand.currencySymbol}${formatted}`
    : `${formatted} ${siteConfig.brand.currencySymbol}`;
}
