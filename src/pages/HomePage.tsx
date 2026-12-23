import { ArrowRight } from 'lucide-react';
import { FEATURED_HOME_ITEMS } from '../data/menuData';
import { MEDIA_ASSETS } from '../config/siteConfig';
import { SmartImage } from '../components/SmartImage';
import type { PageRoute } from '../types/navigation';

interface HomePageProps {
  onNavigate: (path: PageRoute) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* B. Hero Section */}
      <section className="relative overflow-hidden bg-[#292725]">
        <div className="relative min-h-[78vh] lg:min-h-[84vh] flex items-end lg:items-center">
          <SmartImage
            src={MEDIA_ASSETS.heroRitual}
            alt="Freshly poured latte art in a stoneware cup on a sunlit travertine café table at Roast & Ritual"
            fallbackTitle="Roast & Ritual"
            loading="eager"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          {/* Measured editorial contrast scrim ensuring >= 4.5:1 text legibility */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#292725]/85 via-[#292725]/45 to-[#292725]/20 lg:bg-gradient-to-r lg:from-[#292725]/82 lg:via-[#292725]/48 lg:to-transparent"
          />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-20 lg:py-28">
            <div className="max-w-2xl space-y-6">
              <p className="text-sm font-medium tracking-[0.14em] text-[#FAF7F2] drop-shadow-[0_1px_2px_rgba(41,39,37,0.75)]">
                Specialty Coffee &amp; Slow Living Café
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.12] text-[#F5EFE6] tracking-tight">
                A Little Pause. A Better Day.
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-[#F5EFE6]/90 max-w-xl font-light">
                Discover the warmth of freshly brewed coffee, thoughtfully crafted flavours and moments worth slowing down for.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <a
                  href="/menu"
                  onClick={(e) => handleNav(e, '/menu')}
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 text-sm font-medium text-[#F5EFE6] bg-[#80583C] hover:bg-[#4B2E24] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EFE6]"
                >
                  <span>Explore Our Menu</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="inline-flex items-center justify-center px-7 py-3.5 text-sm font-medium text-[#F5EFE6] border border-[#F5EFE6]/55 hover:bg-[#F5EFE6]/12 rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5EFE6]"
                >
                  Discover Our Story
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* C. Brand Introduction */}
      <section className="py-20 lg:py-28 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
                Our Philosophy
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.65rem] font-medium leading-tight text-[#4B2E24]">
                More Than Just Coffee.
              </h2>
              <p className="text-base leading-[1.75] text-[#292725]/85 max-w-xl">
                At Roast &amp; Ritual, we believe the best moments are often the simplest. From the aroma of freshly brewed coffee to the comfort of a welcoming space, every detail is created to make your everyday moments special.
              </p>
              <div className="pt-4 border-t border-[#4B2E24]/12 grid grid-cols-3 gap-6 max-w-lg">
                <div>
                  <p className="font-serif text-xl text-[#4B2E24]">Small-Batch</p>
                  <p className="text-xs text-[#5C5550] mt-1">Freshly roasted daily</p>
                </div>
                <div>
                  <p className="font-serif text-xl text-[#4B2E24]">Warm Space</p>
                  <p className="text-xs text-[#5C5550] mt-1">Sunlit natural interiors</p>
                </div>
                <div>
                  <p className="font-serif text-xl text-[#4B2E24]">Unhurried</p>
                  <p className="text-xs text-[#5C5550] mt-1">Made for real pauses</p>
                </div>
              </div>
              <div className="pt-2">
                <a
                  href="/about"
                  onClick={(e) => handleNav(e, '/about')}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#4B2E24] hover:text-[#80583C] transition-colors duration-150 group"
                >
                  <span>Read our full story</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full min-h-[340px] rounded-xl overflow-hidden bg-[#EAE0D2]">
                <SmartImage
                  src={MEDIA_ASSETS.baristaPour}
                  alt="Barista pouring silky steamed milk into freshly pulled espresso at Roast & Ritual"
                  fallbackTitle="Crafted with Care"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* D. Featured Coffee Section */}
      <section className="py-20 lg:py-28 bg-[#FAF7F2] border-y border-[#4B2E24]/8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="space-y-3 max-w-xl">
              <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
                Featured Beverages
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#4B2E24]">
                Find Your Perfect Cup.
              </h2>
            </div>
            <a
              href="/menu"
              onClick={(e) => handleNav(e, '/menu')}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#4B2E24] hover:text-[#80583C] transition-colors duration-150 whitespace-nowrap shrink-0 group"
            >
              <span>View complete menu</span>
              <ArrowRight
                className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURED_HOME_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group flex flex-col bg-[#F5EFE6] rounded-xl overflow-hidden border border-[#4B2E24]/8 transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EAE0D2]">
                  <SmartImage
                    src={item.image}
                    alt={item.imageAlt}
                    fallbackTitle={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col flex-1 p-6 space-y-3">
                  <p className="text-xs text-[#80583C] tracking-wide">
                    {item.categoryLabel} · {item.servingNote}
                  </p>
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-serif text-xl font-medium text-[#4B2E24]">
                      {item.name}
                    </h3>
                    <span className="text-base font-medium text-[#4B2E24] tabular-nums shrink-0">
                      {item.price}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-[#5C5550] flex-1">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 text-xs text-[#5C5550]">
            Sample menu pricing displayed for preview — easily updated in café configuration once final menu pricing is confirmed.
          </p>
        </div>
      </section>

      {/* E. Brand Experience Section */}
      <section className="py-20 lg:py-28 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
                The Café Experience
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#4B2E24]">
                A Space to Slow Down.
              </h2>
              <p className="text-base leading-relaxed text-[#292725]/85 max-w-2xl">
                Whether it&apos;s a quiet morning, a catch-up with friends or a much-needed afternoon break, find your moment at Roast &amp; Ritual.
              </p>
            </div>
            <div className="lg:col-span-5 lg:flex lg:justify-end">
              <a
                href="/experience"
                onClick={(e) => handleNav(e, '/experience')}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#4B2E24] hover:text-[#80583C] transition-colors duration-150 whitespace-nowrap group"
              >
                <span>Explore the gallery</span>
                <ArrowRight
                  className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <figure className="md:col-span-7 flex flex-col">
              <div className="aspect-[4/3] md:h-full rounded-xl overflow-hidden bg-[#EAE0D2]">
                <SmartImage
                  src={MEDIA_ASSETS.cafeInterior}
                  alt="Warm sunlit Roast & Ritual café interior with arched windows and oak tables"
                  fallbackTitle="Café Interior"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-[#5C5550]">
                Sunlit seating · Arched windows, fluted walnut, and natural linen
              </figcaption>
            </figure>

            <div className="md:col-span-5 flex flex-col gap-6">
              <figure className="flex flex-col flex-1">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EAE0D2]">
                  <SmartImage
                    src={MEDIA_ASSETS.ambienceTable}
                    alt="Quiet corner table by a sunlit window with freshly brewed mocha and open notebook"
                    fallbackTitle="Quiet Moments"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-xs text-[#5C5550]">
                  Unrushed corners · Ideal for reading, journaling, or catching up
                </figcaption>
              </figure>
              <figure className="flex flex-col flex-1">
                <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[#EAE0D2]">
                  <SmartImage
                    src={MEDIA_ASSETS.icedLatte}
                    alt="Chilled iced latte resting on sandstone coaster in warm afternoon light"
                    fallbackTitle="Afternoon Brews"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-xs text-[#5C5550]">
                  Afternoon pauses · Slow-chilled pours crafted to order
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* F. Call-to-Action Section */}
      <section className="py-20 lg:py-24 bg-[#D8C3A5]/45 border-t border-[#4B2E24]/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-10 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#4B2E24] leading-tight">
            Your Next Coffee Moment Awaits.
          </h2>
          <p className="text-base sm:text-lg text-[#292725]/85 max-w-xl mx-auto leading-relaxed">
            Come in, take a seat and discover your new favourite ritual.
          </p>
          <div className="pt-2">
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm font-medium text-[#F5EFE6] bg-[#4B2E24] hover:bg-[#80583C] rounded-md transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B2E24]"
            >
              <span>Visit Us</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
