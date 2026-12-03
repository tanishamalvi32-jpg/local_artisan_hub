import { BrandLogo } from './BrandLogo';
import type { PageRoute } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const links: { label: string; page: PageRoute }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Explore Crafts', page: 'explore' },
    { label: 'Artisans', page: 'artisans' },
    { label: 'Join as an Artisan', page: 'join' },
    { label: 'About', page: 'about' },
  ];

  return (
    <footer className="bg-[#3B2A20] text-[#F8F3EA] border-t border-[#523B2E]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#523B2E]">
          {/* Left Identity */}
          <div className="md:col-span-6 space-y-3">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-2.5 cursor-pointer text-left group"
            >
              <BrandLogo inverted />
              <span className="font-serif text-xl font-semibold tracking-tight text-[#F8F3EA] group-hover:text-[#D4A24C] transition-colors">
                LOCAL ARTISAN HUB
              </span>
            </button>
            <p className="text-sm sm:text-base text-[#E6DDD0] max-w-md leading-relaxed">
              Bridging Rural Craftsmanship with New Opportunities
            </p>
            <p className="text-xs tracking-widest uppercase text-[#D4A24C] pt-1 font-medium">
              Craft • Community • Connection
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-6 md:flex md:justify-end">
            <div className="space-y-3">
              <h3 className="font-serif text-sm font-semibold text-[#F8F3EA] tracking-wide">
                Platform Navigation
              </h3>
              <nav
                aria-label="Footer navigation"
                className="flex flex-wrap gap-x-6 gap-y-2.5"
              >
                {links.map((link) => (
                  <button
                    key={link.page}
                    type="button"
                    onClick={() => onNavigate(link.page)}
                    className="text-sm text-[#E6DDD0]/85 hover:text-[#D4A24C] cursor-pointer transition-colors whitespace-nowrap"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Disclaimer */}
        <div className="pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#E6DDD0]/75">
          <p>Student Design Thinking Project — Prototype</p>
          <p>Visibility · Discovery · Connection</p>
        </div>
      </div>
    </footer>
  );
}
