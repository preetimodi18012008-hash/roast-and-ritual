export const MEDIA_ASSETS = {
  heroRitual: '/src/assets/images/hero_cafe_ritual_1797969807044.jpg',
  cafeInterior: '/src/assets/images/cafe_interior_sanctuary_1797969806695.jpg',
  baristaPour: '/src/assets/images/barista_pour_craft_1797969808524.jpg',
  espressoCup: '/src/assets/images/espresso_classic_cup_1797969808548.jpg',
  icedLatte: '/src/assets/images/iced_latte_glass_1797969808139.jpg',
  ambienceTable: '/src/assets/images/cafe_ambience_table_1797969807653.jpg',
} as const;

export const SITE_CONFIG = {
  brandName: 'ROAST & RITUAL',
  displayName: 'Roast & Ritual',
  tagline: 'A Little Pause. A Better Day.',
  description:
    'A contemporary coffee café built around freshly brewed coffee, warm spaces, and everyday rituals worth slowing down for.',
  contact: {
    addressLine1: '24 Maple & Stone Arcade, Indiranagar',
    addressLine2: 'Bengaluru, Karnataka 560038',
    fullAddress: '24 Maple & Stone Arcade, Indiranagar, Bengaluru, Karnataka 560038',
    phoneDisplay: '+91 98765 43210',
    phoneHref: 'tel:+919876543210',
    email: 'hello@roastandritual.cafe',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Indiranagar+Bengaluru+Specialty+Coffee+Cafe',
  },
  hours: [
    { days: 'Monday – Friday', time: '7:30 AM – 9:00 PM' },
    { days: 'Saturday – Sunday', time: '8:00 AM – 10:00 PM' },
  ],
  social: {
    instagram: 'https://instagram.com/roastandritualcafe',
    facebook: 'https://facebook.com/roastandritualcafe',
    pinterest: 'https://pinterest.com/roastandritualcafe',
  },
  whatsapp: {
    // Configure VITE_WHATSAPP_NUMBER in environment variables when business number is finalized
    number: (import.meta.env.VITE_WHATSAPP_NUMBER as string | undefined)?.replace(/\D/g, '') || '919876543210',
    defaultMessage:
      'Hello Roast & Ritual! I would like to know more about your café and coffee menu.',
  },
  formspree: {
    // Stored in environment configuration so the endpoint is never exposed in the UI
    endpoint: (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() || '',
  },
} as const;

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? SITE_CONFIG.whatsapp.defaultMessage;
  return `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${encodeURIComponent(message)}`;
}
