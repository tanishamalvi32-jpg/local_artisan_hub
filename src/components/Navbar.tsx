import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

export type PageRoute =
  | 'home'
  | 'explore'
  | 'artisans'
  | 'about'
  | 'join'
  | 'product'
  | 'artisan-profile';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

export function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageRoute; matchPages: PageRoute[] }[] = [
    { label: 'Home', page: 'home', matchPages: ['home'] },
    { label: 'Explore Crafts', page: 'explore', matchPages: ['explore', 'product'] },
    { label: 'Artisans', page: 'artisans', matchPages: ['artisans', 'artisan-profile'] },
    { label: 'About', page: 'about', matchPages: ['about'] },
  ];

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F8F3EA]/95 backdrop-blur-sm border-b border-[#E3D8C6]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark + Minimal Icon */}
        <button
          type="button"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2.5 text-left cursor-pointer whitespace-nowrap shrink-0 group"
          aria-label="LOCAL ARTISAN HUB Home"
        >
          <BrandLogo />
          <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight text-[#3B2A20] group-hover:text-[#B85C38] transition-colors">
            LOCAL ARTISAN HUB
          </span>
        </button>

        {/* Zone 2: Desktop Navigation Links */}
        <nav
          className="hidden md:flex items-center gap-7"
          aria-label="Main navigation"
        >
          {navItems.map((item) => {
            const isActive = item.matchPages.includes(currentPage);
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => handleLinkClick(item.page)}
                className={`relative py-1.5 text-sm font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  isActive
                    ? 'text-[#B85C38]'
                    : 'text-[#3B2A20]/85 hover:text-[#B85C38]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#B85C38] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('join')}
            className={`hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150 ${
              currentPage === 'join'
                ? 'bg-[#9A4828] text-white'
                : 'bg-[#B85C38] text-white hover:bg-[#9A4828]'
            }`}
          >
            Join as an Artisan
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#3B2A20] hover:bg-[#EFE7D8] cursor-pointer transition-colors"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E3D8C6] bg-[#FFFDF9] px-4 py-4 space-y-2 shadow-md">
          <nav className="flex flex-col space-y-1" aria-label="Mobile navigation">
            {navItems.map((item) => {
              const isActive = item.matchPages.includes(currentPage);
              return (
                <button
                  key={item.page}
                  type="button"
                  onClick={() => handleLinkClick(item.page)}
                  className={`w-full text-left px-3 py-2.5 rounded-md text-base font-medium cursor-pointer transition-colors ${
                    isActive
                      ? 'bg-[#F8F3EA] text-[#B85C38]'
                      : 'text-[#3B2A20] hover:bg-[#F8F3EA]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
          <div className="pt-2 border-t border-[#E3D8C6]">
            <button
              type="button"
              onClick={() => handleLinkClick('join')}
              className="w-full py-2.5 px-4 bg-[#B85C38] hover:bg-[#9A4828] text-white font-medium text-sm rounded-md cursor-pointer transition-colors"
            >
              Join as an Artisan
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
