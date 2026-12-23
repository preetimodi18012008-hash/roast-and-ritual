import { ArrowRight } from 'lucide-react';
import { MEDIA_ASSETS } from '../config/siteConfig';
import { SmartImage } from '../components/SmartImage';
import type { PageRoute } from '../types/navigation';

interface AboutPageProps {
  onNavigate: (path: PageRoute) => void;
}

const BRAND_VALUES = [
  {
    number: '01',
    title: 'Quality',
    description:
      'Every cup begins with carefully sourced beans, attentive roasting, and water and milk calibrated for balance — never rushed, never compromised.',
  },
  {
    number: '02',
    title: 'Authenticity',
    description:
      'We keep our recipes honest and our hospitality sincere. No unnecessary theatrics — just real ingredients and warm people who love what they pour.',
  },
  {
    number: '03',
    title: 'Comfort',
    description:
      'Natural wood, soft daylight, gentle acoustics, and thoughtfully spaced seating create a café that welcomes solo mornings and long conversations alike.',
  },
  {
    number: '04',
    title: 'Connection',
    description:
      'Coffee has a quiet way of bringing people closer. We design every table and counter interaction to feel personal, neighbourly, and unhurried.',
  },
  {
    number: '05',
    title: 'Simplicity',
    description:
      'We strip away the clutter of fast daily routines so you can focus on the warmth in your hands and the calm of the present moment.',
  },
];

export function AboutPage({ onNavigate }: AboutPageProps) {
  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Page Header */}
      <section className="pt-16 pb-14 lg:pt-24 lg:pb-20 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
              About Roast &amp; Ritual
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#4B2E24] leading-[1.15]">
              Coffee Deserves to Be Experienced, Not Rushed.
            </h1>
            <p className="text-base sm:text-lg text-[#5C5550] leading-relaxed max-w-2xl">
              A contemporary neighbourhood café created for warm conversations, quiet focus, and the small everyday rituals that ground a busy day.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 lg:py-24 bg-[#FAF7F2] border-y border-[#4B2E24]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] rounded-xl overflow-hidden bg-[#EAE0D2]">
                <SmartImage
                  src={MEDIA_ASSETS.cafeInterior}
                  alt="Warm sunlit interior of Roast & Ritual with natural oak tables and calm seating"
                  fallbackTitle="Our Story"
                  loading="eager"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
                Our Story
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#4B2E24]">
                Built Around Everyday Warmth.
              </h2>
              <p className="text-base leading-[1.8] text-[#292725]/90">
                Roast &amp; Ritual was created around a simple belief: coffee deserves to be experienced, not rushed. We want to bring people together through thoughtfully prepared coffee and welcoming spaces where everyday moments become memorable.
              </p>
              <p className="text-base leading-[1.8] text-[#5C5550]">
                Whether you arrive early with a book before the city wakes, meet a friend over afternoon cappuccinos, or pause for ten quiet minutes with a freshly pulled espresso, our doors are open to make that moment feel genuinely yours.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="py-20 lg:py-28 bg-[#4B2E24] text-[#F5EFE6]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-6">
          <p className="text-xs font-medium tracking-[0.16em] text-[#D8C3A5]">
            Our Philosophy
          </p>
          <blockquote className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal italic leading-[1.28] text-[#F5EFE6]">
            &ldquo;Good coffee, genuine experiences and meaningful moments.&rdquo;
          </blockquote>
          <p className="text-sm sm:text-base text-[#F5EFE6]/75 max-w-2xl mx-auto leading-relaxed pt-2">
            Every detail — from the tactile weight of our handmade stoneware cups to the gentle warmth of morning light across timber tables — is shaped to invite you to exhale and stay awhile.
          </p>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 lg:py-28 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 space-y-5">
              <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
                Our Values
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#4B2E24]">
                What Guides Every Pour.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#5C5550]">
                Five quiet principles shape how we roast, brew, design our space, and welcome every guest who walks through our doors.
              </p>
              <div className="pt-4">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EAE0D2]">
                  <SmartImage
                    src={MEDIA_ASSETS.espressoCup}
                    alt="Freshly pulled dark espresso with rich crema in speckled ceramic cup"
                    fallbackTitle="Craft & Quality"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 divide-y divide-[#4B2E24]/12 border-t border-b border-[#4B2E24]/12">
              {BRAND_VALUES.map((value) => (
                <div
                  key={value.number}
                  className="py-7 sm:py-8 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-serif text-lg text-[#80583C] tabular-nums">
                    {value.number}.
                  </span>
                  <h3 className="sm:col-span-3 font-serif text-2xl font-medium text-[#4B2E24]">
                    {value.title}
                  </h3>
                  <p className="sm:col-span-7 text-sm sm:text-base leading-relaxed text-[#5C5550]">
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Invitation */}
      <section className="py-16 lg:py-20 bg-[#D8C3A5]/40 border-t border-[#4B2E24]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#4B2E24]">
              Ready to find your favourite table?
            </h2>
            <p className="text-sm sm:text-base text-[#5C5550]">
              Browse our coffee menu or stop by the café for a slow morning cup.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="/menu"
              onClick={(e) => handleNav(e, '/menu')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F5EFE6] bg-[#4B2E24] hover:bg-[#80583C] rounded-md transition-colors duration-150 whitespace-nowrap"
            >
              <span>Explore Our Menu</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-[#4B2E24] border border-[#4B2E24]/30 hover:bg-[#4B2E24]/8 rounded-md transition-colors duration-150 whitespace-nowrap"
            >
              Visit Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
