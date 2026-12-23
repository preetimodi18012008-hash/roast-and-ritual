import { ArrowUpRight, Instagram, Facebook, MapPin, Phone, Mail } from 'lucide-react';
import { NAV_ITEMS, type PageRoute } from '../types/navigation';
import { SITE_CONFIG } from '../config/siteConfig';

interface FooterProps {
  onNavigate: (path: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#4B2E24] text-[#F5EFE6] border-t border-[#D8C3A5]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-block font-serif text-xl font-semibold tracking-[0.14em] text-[#F5EFE6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5]"
            >
              {SITE_CONFIG.brandName}
            </a>
            <p className="font-serif italic text-lg text-[#D8C3A5]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="text-sm leading-relaxed text-[#F5EFE6]/80 max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-4 pt-2">
              <a
                href={SITE_CONFIG.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Roast & Ritual on Instagram"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#D8C3A5]/25 text-[#F5EFE6] hover:bg-[#80583C] hover:border-[#80583C] transition-colors duration-150"
              >
                <Instagram className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Roast & Ritual on Facebook"
                className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#D8C3A5]/25 text-[#F5EFE6] hover:bg-[#80583C] hover:border-[#80583C] transition-colors duration-150"
              >
                <Facebook className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.contact.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Get directions to Roast & Ritual on Google Maps"
                className="inline-flex items-center gap-1.5 text-sm text-[#D8C3A5] hover:text-[#F5EFE6] transition-colors duration-150 ml-1"
              >
                <span>Directions</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-[#D8C3A5]">
              Explore
            </h2>
            <ul className="space-y-2.5">
              {NAV_ITEMS.map((item) => (
                <li key={item.path}>
                  <a
                    href={item.path}
                    onClick={(e) => handleLinkClick(e, item.path)}
                    className="text-sm text-[#F5EFE6]/85 hover:text-[#D8C3A5] transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-[#D8C3A5]">
              Opening Hours
            </h2>
            <dl className="space-y-3 text-sm">
              {SITE_CONFIG.hours.map((entry) => (
                <div key={entry.days} className="space-y-0.5">
                  <dt className="text-[#F5EFE6]/70">{entry.days}</dt>
                  <dd className="text-[#F5EFE6] tabular-nums">{entry.time}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="font-sans text-xs font-medium tracking-[0.14em] text-[#D8C3A5]">
              Visit &amp; Contact
            </h2>
            <ul className="space-y-3 text-sm text-[#F5EFE6]/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D8C3A5] shrink-0 mt-0.5" aria-hidden="true" />
                <span>
                  {SITE_CONFIG.contact.addressLine1}
                  <br />
                  {SITE_CONFIG.contact.addressLine2}
                </span>
              </li>
              <li>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#D8C3A5] transition-colors duration-150 tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#D8C3A5] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="inline-flex items-center gap-2.5 hover:text-[#D8C3A5] transition-colors duration-150 break-all"
                >
                  <Mail className="w-4 h-4 text-[#D8C3A5] shrink-0" aria-hidden="true" />
                  <span>{SITE_CONFIG.contact.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 pt-8 border-t border-[#D8C3A5]/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#F5EFE6]/65">
          <p>
            © {currentYear} {SITE_CONFIG.displayName}. All rights reserved.
          </p>
          <p className="text-[#D8C3A5]/80">
            Crafted for slow mornings and meaningful moments.
          </p>
        </div>
      </div>
    </footer>
  );
}
