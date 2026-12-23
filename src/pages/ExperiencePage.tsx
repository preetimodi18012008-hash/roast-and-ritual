import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowRight } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory, type GalleryItem } from '../data/galleryData';
import { SmartImage } from '../components/SmartImage';
import type { PageRoute } from '../types/navigation';

interface ExperiencePageProps {
  onNavigate: (path: PageRoute) => void;
}

const FILTER_TABS: { id: GalleryCategory; label: string }[] = [
  { id: 'all', label: 'All Moments' },
  { id: 'space', label: 'The Space' },
  { id: 'craft', label: 'Coffee Craft' },
  { id: 'rituals', label: 'Daily Rituals' },
];

export function ExperiencePage({ onNavigate }: ExperiencePageProps) {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('all');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const visibleItems =
    activeCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const selectedIndex = selectedItem
    ? visibleItems.findIndex((item) => item.id === selectedItem.id)
    : -1;

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedItem(null);
      } else if (event.key === 'ArrowRight' && visibleItems.length > 1) {
        const nextIndex = (selectedIndex + 1) % visibleItems.length;
        setSelectedItem(visibleItems[nextIndex]);
      } else if (event.key === 'ArrowLeft' && visibleItems.length > 1) {
        const prevIndex = (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
        setSelectedItem(visibleItems[prevIndex]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem, selectedIndex, visibleItems]);

  const handleNav = (event: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <div>
      {/* Header */}
      <section className="pt-16 pb-12 lg:pt-24 lg:pb-16 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-4">
              <p className="text-xs font-medium tracking-[0.14em] text-[#80583C]">
                Our Experience
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#4B2E24] leading-[1.15]">
                A Glimpse Into the Ritual.
              </h1>
              <p className="text-base text-[#5C5550] leading-relaxed">
                Warm natural daylight, tactile oak and linen textures, and the quiet rhythm of espresso being crafted behind the bar.
              </p>
            </div>

            {/* Interactive Category Filter Controls */}
            <div
              role="tablist"
              aria-label="Filter café photography"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#EAE0D2] rounded-lg self-start lg:self-auto"
            >
              {FILTER_TABS.map((tab) => {
                const isSelected = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B2E24] ${
                      isSelected
                        ? 'bg-[#4B2E24] text-[#F5EFE6]'
                        : 'text-[#4B2E24]/80 hover:text-[#4B2E24] hover:bg-[#F5EFE6]/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20 lg:pb-28 bg-[#F5EFE6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleItems.map((item) => (
              <figure key={item.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  aria-label={`View larger photograph: ${item.title}`}
                  className="w-full text-left rounded-xl overflow-hidden bg-[#EAE0D2] border border-[#4B2E24]/8 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4B2E24]"
                >
                  <div className={`${item.aspectClass} overflow-hidden`}>
                    <SmartImage
                      src={item.image}
                      alt={item.alt}
                      fallbackTitle={item.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                </button>
                <figcaption className="pt-4 space-y-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <h2 className="font-serif text-lg font-medium text-[#4B2E24]">
                      {item.title}
                    </h2>
                    <span className="text-xs text-[#80583C] whitespace-nowrap shrink-0">
                      {item.categoryLabel}
                    </span>
                  </div>
                  <p className="text-sm text-[#5C5550] leading-relaxed">
                    {item.caption}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Space Details Strip */}
      <section className="py-16 lg:py-20 bg-[#FAF7F2] border-t border-[#4B2E24]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-[#4B2E24]/10">
            <div className="space-y-2">
              <h3 className="font-serif text-xl text-[#4B2E24]">Quiet Work Corners</h3>
              <p className="text-sm text-[#5C5550] leading-relaxed">
                Comfortable seating with soft natural light and high-speed Wi-Fi for students, creatives, and independent mornings.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-xl text-[#4B2E24]">Unhurried Gatherings</h3>
              <p className="text-sm text-[#5C5550] leading-relaxed">
                Warm oak bistro tables and linen banquettes arranged for unhurried catch-ups with friends over fresh coffee.
              </p>
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-xl text-[#4B2E24]">Tactile Craftsmanship</h3>
              <p className="text-sm text-[#5C5550] leading-relaxed">
                Hand-thrown stoneware mugs, travertine counters, and curated acoustic playlists designed to soothe the senses.
              </p>
            </div>
          </div>

          <div className="pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
            <p className="font-serif text-2xl text-[#4B2E24]">
              Experience the atmosphere in person.
            </p>
            <a
              href="/contact"
              onClick={(e) => handleNav(e, '/contact')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F5EFE6] bg-[#4B2E24] hover:bg-[#80583C] rounded-md transition-colors duration-150 whitespace-nowrap"
            >
              <span>Plan Your Visit</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Accessible Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 bg-[#292725]/92 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-[#F5EFE6] rounded-xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#4B2E24]/10">
              <div>
                <p className="font-serif text-lg text-[#4B2E24]">{selectedItem.title}</p>
                <p className="text-xs text-[#80583C]">{selectedItem.categoryLabel}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close photograph viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md text-[#4B2E24] hover:bg-[#D8C3A5]/45 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-[#292725] aspect-[4/3] max-h-[68vh] w-full flex items-center justify-center overflow-hidden">
              <SmartImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                fallbackTitle={selectedItem.title}
                className="w-full h-full object-cover"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const prevIndex =
                        (selectedIndex - 1 + visibleItems.length) % visibleItems.length;
                      setSelectedItem(visibleItems[prevIndex]);
                    }}
                    aria-label="Previous photograph"
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#292725]/70 text-[#F5EFE6] hover:bg-[#4B2E24] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const nextIndex = (selectedIndex + 1) % visibleItems.length;
                      setSelectedItem(visibleItems[nextIndex]);
                    }}
                    aria-label="Next photograph"
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#292725]/70 text-[#F5EFE6] hover:bg-[#4B2E24] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4">
              <p className="text-sm text-[#292725]/85">{selectedItem.caption}</p>
              <span className="text-xs text-[#5C5550] tabular-nums whitespace-nowrap shrink-0">
                {selectedIndex + 1} / {visibleItems.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
