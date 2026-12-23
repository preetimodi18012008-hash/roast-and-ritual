import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { MenuPage } from './pages/MenuPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import type { PageRoute } from './types/navigation';

const PAGE_METADATA: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Roast & Ritual — A Little Pause. A Better Day.',
    description:
      'Discover freshly brewed specialty coffee, thoughtfully crafted flavours, and a warm welcoming café space to slow down at Roast & Ritual.',
  },
  '/about': {
    title: 'About Us — Roast & Ritual',
    description:
      'Learn the story, philosophy, and five guiding values behind Roast & Ritual — good coffee, genuine experiences, and meaningful moments.',
  },
  '/menu': {
    title: 'Coffee Menu — Roast & Ritual',
    description:
      'Browse our Espresso Classics, Signature Coffee, Cold Coffee, and Additional Beverages crafted fresh to order at Roast & Ritual.',
  },
  '/experience': {
    title: 'Our Experience & Gallery — Roast & Ritual',
    description:
      'Step inside Roast & Ritual through our gallery of warm café interiors, artisanal coffee pours, and sunlit everyday moments.',
  },
  '/contact': {
    title: 'Contact & Visit Us — Roast & Ritual',
    description:
      'Find Roast & Ritual opening hours, café address, directions, WhatsApp contact, and send an enquiry directly to our team.',
  },
};

function normalizePath(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (
    cleaned === '/' ||
    cleaned === '/about' ||
    cleaned === '/menu' ||
    cleaned === '/experience' ||
    cleaned === '/contact'
  ) {
    return cleaned;
  }
  return '/';
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname)
  );

  const navigate = useCallback((nextPath: PageRoute) => {
    if (nextPath !== currentPath) {
      window.history.pushState({}, '', nextPath);
      setCurrentPath(nextPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Synchronize page title and SEO meta description per route
  useEffect(() => {
    const meta = PAGE_METADATA[currentPath];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) {
      descTag.setAttribute('content', meta.description);
    }
    const ogTitleTag = document.querySelector('meta[property="og:title"]');
    if (ogTitleTag) {
      ogTitleTag.setAttribute('content', meta.title);
    }
    const ogDescTag = document.querySelector('meta[property="og:description"]');
    if (ogDescTag) {
      ogDescTag.setAttribute('content', meta.description);
    }
  }, [currentPath]);

  const renderPage = () => {
    switch (currentPath) {
      case '/about':
        return <AboutPage onNavigate={navigate} />;
      case '/menu':
        return <MenuPage onNavigate={navigate} />;
      case '/experience':
        return <ExperiencePage onNavigate={navigate} />;
      case '/contact':
        return <ContactPage />;
      case '/':
      default:
        return <HomePage onNavigate={navigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFE6] text-[#292725]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#4B2E24] focus:text-[#F5EFE6] focus:rounded-md"
      >
        Skip to main content
      </a>

      <Navbar currentPath={currentPath} onNavigate={navigate} />

      <main id="main-content" className="flex-1">
        {renderPage()}
      </main>

      <Footer onNavigate={navigate} />
      <WhatsAppButton />
    </div>
  );
}
