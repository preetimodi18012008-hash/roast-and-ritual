import { MEDIA_ASSETS } from '../config/siteConfig';

export type MenuCategoryId =
  | 'espresso-classics'
  | 'signature-coffee'
  | 'cold-coffee'
  | 'additional-beverages';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  categoryLabel: string;
  description: string;
  servingNote: string;
  price: string; // Editable sample price until final café menu is confirmed
  image: string;
  imageAlt: string;
  featuredOnHome?: boolean;
}

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  title: string;
  subtitle: string;
}

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'espresso-classics',
    title: 'Espresso Classics',
    subtitle: 'Foundational brews pulled fresh from our house-roasted espresso blend.',
  },
  {
    id: 'signature-coffee',
    title: 'Signature Coffee',
    subtitle: 'Thoughtfully balanced house recipes with subtle warmth and layered sweetness.',
  },
  {
    id: 'cold-coffee',
    title: 'Cold Coffee',
    subtitle: 'Crisp, slow-chilled pours crafted for unhurried afternoons.',
  },
  {
    id: 'additional-beverages',
    title: 'Additional Beverages',
    subtitle: 'Comforting non-coffee rituals steeped and whisked with the same care.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Espresso Classics
  {
    id: 'espresso',
    name: 'Espresso',
    category: 'espresso-classics',
    categoryLabel: 'Espresso Classics',
    description:
      'A rich, velvety double shot with roasted hazelnut aromatics and a lingering cocoa finish.',
    servingNote: 'Hot · Double Shot',
    price: '₹160',
    image: MEDIA_ASSETS.espressoCup,
    imageAlt: 'Freshly pulled double espresso with hazelnut crema in a speckled stoneware cup',
    featuredOnHome: true,
  },
  {
    id: 'americano',
    name: 'Americano',
    category: 'espresso-classics',
    categoryLabel: 'Espresso Classics',
    description:
      'Our house espresso lengthened with filtered hot water for a clean, mellow, full-bodied cup.',
    servingNote: 'Hot · Clean & Smooth',
    price: '₹190',
    image: MEDIA_ASSETS.espressoCup,
    imageAlt: 'Warm dark Americano served in a handmade stoneware cup on travertine stone',
    featuredOnHome: true,
  },
  {
    id: 'cappuccino',
    name: 'Cappuccino',
    category: 'espresso-classics',
    categoryLabel: 'Espresso Classics',
    description:
      'Equal harmony of bold espresso, steamed milk, and airy microfoam crowned with delicate latte art.',
    servingNote: 'Hot · Velvety Foam',
    price: '₹230',
    image: MEDIA_ASSETS.baristaPour,
    imageAlt: 'Barista pouring velvety microfoam into a freshly crafted cappuccino',
    featuredOnHome: true,
  },
  {
    id: 'cafe-latte',
    name: 'Café Latte',
    category: 'espresso-classics',
    categoryLabel: 'Espresso Classics',
    description:
      'Silky steamed milk folded gently into smooth espresso for a comforting, creamy everyday favourite.',
    servingNote: 'Hot · Silky & Creamy',
    price: '₹240',
    image: MEDIA_ASSETS.heroRitual,
    imageAlt: 'Café Latte with rosetta latte art in a matte ceramic cup on warm stone',
    featuredOnHome: true,
  },
  {
    id: 'flat-white',
    name: 'Flat White',
    category: 'espresso-classics',
    categoryLabel: 'Espresso Classics',
    description:
      'Espresso-forward warmth balanced with finely textured glossy microfoam in a smaller ceramic pour.',
    servingNote: 'Hot · Espresso Forward',
    price: '₹240',
    image: MEDIA_ASSETS.baristaPour,
    imageAlt: 'Flat white poured with glossy steamed milk into stoneware',
  },

  // Signature Coffee
  {
    id: 'mocha',
    name: 'Mocha',
    category: 'signature-coffee',
    categoryLabel: 'Signature Coffee',
    description:
      'Single-origin dark cocoa melted into fresh espresso and steamed milk, finished with a light cocoa dusting.',
    servingNote: 'Hot · Dark Cocoa',
    price: '₹270',
    image: MEDIA_ASSETS.ambienceTable,
    imageAlt: 'Warm mocha dusted with cocoa powder on a sunlit oak café table',
    featuredOnHome: true,
  },
  {
    id: 'caramel-latte',
    name: 'Caramel Latte',
    category: 'signature-coffee',
    categoryLabel: 'Signature Coffee',
    description:
      'House-simmered golden caramel paired with rich espresso and velvety steamed milk for gentle warmth.',
    servingNote: 'Hot or Iced · House Caramel',
    price: '₹280',
    image: MEDIA_ASSETS.heroRitual,
    imageAlt: 'Caramel Latte served in a handcrafted stoneware mug in warm morning light',
  },
  {
    id: 'vanilla-latte',
    name: 'Vanilla Latte',
    category: 'signature-coffee',
    categoryLabel: 'Signature Coffee',
    description:
      'Fragrant Madagascar vanilla bean infusion swirled through our signature café latte.',
    servingNote: 'Hot or Iced · Vanilla Bean',
    price: '₹270',
    image: MEDIA_ASSETS.baristaPour,
    imageAlt: 'Vanilla latte poured fresh behind the wooden coffee counter',
  },
  {
    id: 'signature-cold-coffee',
    name: 'Signature Cold Coffee',
    category: 'signature-coffee',
    categoryLabel: 'Signature Coffee',
    description:
      'Our house chilled coffee shaken with chilled milk and subtle brown sugar notes for a lush, creamy finish.',
    servingNote: 'Chilled · House Favourite',
    price: '₹290',
    image: MEDIA_ASSETS.icedLatte,
    imageAlt: 'Signature Cold Coffee layered over ice in a tall fluted glass',
  },

  // Cold Coffee
  {
    id: 'iced-americano',
    name: 'Iced Americano',
    category: 'cold-coffee',
    categoryLabel: 'Cold Coffee',
    description:
      'Bright, crisp double espresso poured over crystal-clear ice and cold filtered water.',
    servingNote: 'Iced · Crisp & Refreshing',
    price: '₹210',
    image: MEDIA_ASSETS.icedLatte,
    imageAlt: 'Chilled espresso poured over ice in a clear glass on sandstone',
  },
  {
    id: 'iced-latte',
    name: 'Iced Latte',
    category: 'cold-coffee',
    categoryLabel: 'Cold Coffee',
    description:
      'Rich espresso cascading gently through cold milk and ice for a smooth, refreshing pause.',
    servingNote: 'Iced · Layered Pour',
    price: '₹260',
    image: MEDIA_ASSETS.icedLatte,
    imageAlt: 'Tall fluted glass of iced latte with espresso swirling through cold milk',
    featuredOnHome: true,
  },
  {
    id: 'cold-coffee',
    name: 'Cold Coffee',
    category: 'cold-coffee',
    categoryLabel: 'Cold Coffee',
    description:
      'Classic blended café cold coffee with rich roast character and a chilled, frothy crown.',
    servingNote: 'Blended · Classic Chill',
    price: '₹250',
    image: MEDIA_ASSETS.icedLatte,
    imageAlt: 'Chilled classic cold coffee served on a sandstone coaster',
  },

  // Additional Beverages
  {
    id: 'artisanal-tea',
    name: 'Artisanal Loose-Leaf Tea',
    category: 'additional-beverages',
    categoryLabel: 'Additional Beverages',
    description:
      'Choice of spiced Assam chai, fragrant Earl Grey, or soothing chamomile blossoms steeped to order.',
    servingNote: 'Hot · Steeped Fresh',
    price: '₹190',
    image: MEDIA_ASSETS.ambienceTable,
    imageAlt: 'Steeped warm tea beside a quiet window table at Roast & Ritual',
  },
  {
    id: 'hot-chocolate',
    name: 'Hot Chocolate',
    category: 'additional-beverages',
    categoryLabel: 'Additional Beverages',
    description:
      'Rich 64% melted couverture chocolate whisked into silky steamed milk for pure comfort in a cup.',
    servingNote: 'Hot · Rich & Cozy',
    price: '₹250',
    image: MEDIA_ASSETS.ambienceTable,
    imageAlt: 'Velvety hot chocolate dusted with cocoa on a sunlit wooden café table',
  },
  {
    id: 'seasonal-infusion',
    name: 'House Café Botanicals',
    category: 'additional-beverages',
    categoryLabel: 'Additional Beverages',
    description:
      'Rotating seasonal café creations including honey-cinnamon steamer and chilled citrus hibiscus.',
    servingNote: 'Hot or Iced · Seasonal',
    price: '₹240',
    image: MEDIA_ASSETS.cafeInterior,
    imageAlt: 'Warm sunlit café counter offering seasonal house beverages',
  },
];

export const FEATURED_HOME_ITEMS = MENU_ITEMS.filter((item) => item.featuredOnHome);
