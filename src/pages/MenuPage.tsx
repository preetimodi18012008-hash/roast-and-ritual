import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  type MenuCategoryId,
} from '../data/menuData';
import { SmartImage } from '../components/SmartImage';
import { getWhatsAppUrl } from '../config/siteConfig';
import type { PageRoute } from '../types/navigation';

interface MenuPageProps {
  onNavigate: (path: PageRoute) => void;
}

type CategoryFilter = 'all' | MenuCategoryId;

export function MenuPage({ onNavigate }: MenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');

  const visibleCategories =
    selectedCategory === 'all'
      ? MENU_CATEGORIES
      : MENU_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Header & Category Filter */}
      <section className="pt-16 pb-12 lg:pt-24 lg:pb-16 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
              Our Menu
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#4B2E24] leading-[1.15]">
              Thoughtfully Crafted Cups.
            </h1>
            <p className="text-base text-[#5C5550] leading-relaxed">
              Every beverage is brewed to order using freshly roasted beans, steamed milk, and natural ingredients. Oat and almond milk alternatives are available upon request.
            </p>
          </div>

          {/* Interactive Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="mt-10 inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE0D2] rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B2E24] ${
                selectedCategory === 'all'
                  ? 'bg-[#4B2E24] text-[#F5EFE6]'
                  : 'text-[#4B2E24]/80 hover:text-[#4B2E24] hover:bg-[#F5EFE6]/60'
              }`}
            >
              All Offerings
            </button>
            {MENU_CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B2E24] ${
                    isSelected
                      ? 'bg-[#4B2E24] text-[#F5EFE6]'
                      : 'text-[#4B2E24]/80 hover:text-[#4B2E24] hover:bg-[#F5EFE6]/60'
                  }`}
                >
                  {category.title}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Menu Category Sections */}
      <section className="pb-20 lg:pb-28 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 space-y-20">
          {visibleCategories.map((category) => {
            const categoryItems = MENU_ITEMS.filter(
              (item) => item.category === category.id
            );

            return (
              <div key={category.id} className="space-y-8">
                <div className="pb-5 border-b border-[#4B2E24]/15 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                  <div className="space-y-1.5">
                    <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#4B2E24]">
                      {category.title}
                    </h2>
                    <p className="text-sm text-[#5C5550]">{category.subtitle}</p>
                  </div>
                  <span className="text-xs text-[#80583C] tabular-nums whitespace-nowrap shrink-0">
                    {categoryItems.length}{' '}
                    {categoryItems.length === 1 ? 'selection' : 'selections'}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {categoryItems.map((item) => (
                    <article
                      key={item.id}
                      className="group flex flex-col bg-[#FAF7F2] rounded-xl overflow-hidden border border-[#4B2E24]/8 transition-transform duration-200 hover:-translate-y-0.5"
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
                          {item.servingNote}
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
              </div>
            );
          })}

          {/* Editorial Note for Sample Prices */}
          <div className="pt-8 border-t border-[#4B2E24]/12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-xl">
              <p className="text-sm font-medium text-[#4B2E24]">
                Customisations &amp; Seasonal Availability
              </p>
              <p className="text-xs sm:text-sm text-[#5C5550] leading-relaxed">
                Sample menu items and prices are shown for preview and may be updated when the seasonal café menu is finalised. Ask our baristas about single-origin pours or dietary options.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={getWhatsAppUrl(
                  'Hello Roast & Ritual! I have a question about your coffee menu.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#4B2E24] border border-[#4B2E24]/30 hover:bg-[#4B2E24]/8 rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                Ask on WhatsApp
              </a>
              <a
                href="/contact"
                onClick={(e) => handleNav(e, '/contact')}
                className="inline-flex items-center justify-center gap-2 px-6 py-2.5 text-sm font-medium text-[#F5EFE6] bg-[#4B2E24] hover:bg-[#80583C] rounded-md transition-colors duration-150 whitespace-nowrap"
              >
                <span>Visit the Café</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
