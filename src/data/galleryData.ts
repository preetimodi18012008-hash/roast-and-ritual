import { MEDIA_ASSETS } from '../config/siteConfig';

export type GalleryCategory = 'all' | 'space' | 'craft' | 'rituals';

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  category: Exclude<GalleryCategory, 'all'>;
  categoryLabel: string;
  image: string;
  alt: string;
  aspectClass: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'morning-sanctuary',
    title: 'The Morning Sanctuary',
    caption: 'Arched windows, fluted walnut, and soft linen seating built for unhurried conversation.',
    category: 'space',
    categoryLabel: 'Café Interior',
    image: MEDIA_ASSETS.cafeInterior,
    alt: 'Sunlit Roast & Ritual café interior with arched windows, oak tables, and fluted walnut bar',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'microfoam-pour',
    title: 'Craft in Every Pour',
    caption: 'Velvety microfoam folded slowly into freshly pulled house espresso behind the oak bar.',
    category: 'craft',
    categoryLabel: 'Coffee Preparation',
    image: MEDIA_ASSETS.baristaPour,
    alt: 'Barista carefully pouring latte art into a handmade stoneware mug by the window',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'morning-latte-stone',
    title: 'A Little Pause',
    caption: 'Morning sunlight across travertine stone and a warm matte stoneware latte.',
    category: 'rituals',
    categoryLabel: 'Beverage Detail',
    image: MEDIA_ASSETS.heroRitual,
    alt: 'Latte art in a ceramic cup on a travertine table with brass spoon and linen napkin',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'quiet-corner',
    title: 'Window Corner Ritual',
    caption: 'An open notebook, a dusted mocha, and a quiet seat away from the afternoon rush.',
    category: 'rituals',
    categoryLabel: 'Lifestyle & Ambience',
    image: MEDIA_ASSETS.ambienceTable,
    alt: 'Sunlit window café table with a warm mocha, open notebook, and terracotta greenery',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'golden-crema',
    title: 'The Heart of the Roast',
    caption: 'Rich hazelnut crema in hand-thrown ceramicware, pulled with precision and patience.',
    category: 'craft',
    categoryLabel: 'Coffee Detail',
    image: MEDIA_ASSETS.espressoCup,
    alt: 'Close-up of freshly pulled espresso with golden crema in a speckled stoneware cup',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'chilled-cascade',
    title: 'Afternoon Slowdown',
    caption: 'Layered iced café latte swirling gently over ice for warm, easygoing afternoons.',
    category: 'rituals',
    categoryLabel: 'Cold Coffee',
    image: MEDIA_ASSETS.icedLatte,
    alt: 'Tall ribbed glass of iced latte on a sandstone coaster in warm natural light',
    aspectClass: 'aspect-[4/3]',
  },
];
