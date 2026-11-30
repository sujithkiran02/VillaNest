import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Home } from 'lucide-react';
import { Button } from '../ui/Button';

interface NavbarProps {
  currentView?: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation';
  onNavigate?: (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => void;
  onOpenValuation?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView = 'home',
  onNavigate
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (view: 'home' | 'about' | 'services' | 'properties' | 'contact' | 'valuation') => {
    onNavigate?.(view);
    setMobileMenuOpen(false);
    setPagesDropdownOpen(false);
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-6 pt-4 transition-all duration-300">
      <nav
        className={`w-full max-w-6xl mx-auto rounded-full transition-all duration-300 flex items-center justify-between px-5 py-2.5 sm:px-6 sm:py-3 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-float border border-white/40'
            : 'bg-white/85 backdrop-blur-md shadow-soft border border-white/30'
        }`}
      >
        {/* Brand Logo */}
        <button
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 group cursor-pointer focus:outline-none"
        >
          <div className="w-8 h-8 rounded-lg bg-brand-orange/10 flex items-center justify-center text-brand-orange group-hover:bg-brand-orange group-hover:text-white transition-colors duration-300">
            <Home className="w-4 h-4 stroke-[2.2]" />
          </div>
          <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-brand-dark">
            VillaNest
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-7 text-sm font-medium text-brand-dark/80">
          <button
            onClick={() => handleNav('home')}
            className={`transition-colors cursor-pointer ${
              currentView === 'home'
                ? 'text-brand-orange font-bold'
                : 'hover:text-brand-orange text-brand-dark/80'
            }`}
          >
            Home
          </button>

          <button
            onClick={() => handleNav('about')}
            className={`transition-colors cursor-pointer ${
              currentView === 'about'
                ? 'text-brand-orange font-bold'
                : 'hover:text-brand-orange text-brand-dark/80'
            }`}
          >
            About
          </button>

          <button
            onClick={() => handleNav('services')}
            className={`transition-colors cursor-pointer ${
              currentView === 'services'
                ? 'text-brand-orange font-bold'
                : 'hover:text-brand-orange text-brand-dark/80'
            }`}
          >
            Services
          </button>

          <button
            onClick={() => handleNav('properties')}
            className={`transition-colors cursor-pointer ${
              currentView === 'properties'
                ? 'text-brand-orange font-bold'
                : 'hover:text-brand-orange text-brand-dark/80'
            }`}
          >
            Properties
          </button>
          
          {/* Pages Dropdown */}
          <div className="relative" onMouseLeave={() => setPagesDropdownOpen(false)}>
            <button
              onClick={() => setPagesDropdownOpen(!pagesDropdownOpen)}
              onMouseEnter={() => setPagesDropdownOpen(true)}
              className="flex items-center gap-1 hover:text-brand-orange transition-colors focus:outline-none cursor-pointer"
            >
              <span>Pages</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${pagesDropdownOpen ? 'rotate-180 text-brand-orange' : ''}`} />
            </button>

            {pagesDropdownOpen && (
              <div className="absolute top-full left-0 mt-3 w-56 rounded-2xl bg-white shadow-float border border-brand-border p-3 flex flex-col gap-1 text-xs">
                <span className="text-[10px] font-bold uppercase tracking-wider text-brand-muted px-2 py-1">Main Pages</span>
                <button
                  onClick={() => handleNav('home')}
                  className="px-2.5 py-1.5 rounded-lg hover:bg-brand-sand text-left font-medium text-brand-dark cursor-pointer"
                >
                  Home
                </button>
                <button
                  onClick={() => handleNav('about')}
                  className="px-2.5 py-1.5 rounded-lg hover:bg-brand-sand text-left font-medium text-brand-dark cursor-pointer"
                >
                  About Us
                </button>
                <button
                  onClick={() => handleNav('services')}
                  className="px-2.5 py-1.5 rounded-lg hover:bg-brand-sand text-left font-medium text-brand-dark cursor-pointer"
                >
                  Services & Pricing
                </button>
                <button
                  onClick={() => handleNav('properties')}
                  className="px-2.5 py-1.5 rounded-lg hover:bg-brand-sand text-left font-medium text-brand-dark cursor-pointer"
                >
                  Properties & Listings
                </button>
                <button
                  onClick={() => handleNav('contact')}
                  className="px-2.5 py-1.5 rounded-lg hover:bg-brand-sand text-left font-medium text-brand-dark cursor-pointer"
                >
                  Contact
                </button>
                <button
                  onClick={() => handleNav('valuation')}
                  className="px-2.5 py-1.5 rounded-lg hover:bg-brand-sand text-left font-medium text-brand-dark cursor-pointer text-brand-orange"
                >
                  Free Valuation
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => handleNav('contact')}
            className={`transition-colors cursor-pointer ${
              currentView === 'contact'
                ? 'text-brand-orange font-bold'
                : 'hover:text-brand-orange text-brand-dark/80'
            }`}
          >
            Contact
          </button>
        </div>

        {/* Free Valuation Action Button */}
        <div className="hidden md:flex items-center gap-3">
          <Button
            size="sm"
            withArrow={true}
            onClick={() => handleNav('valuation')}
            className="cursor-pointer"
          >
            Free Valuation
          </Button>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <div className="flex items-center md:hidden gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full hover:bg-black/5 text-brand-dark transition-colors focus:outline-none"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 mt-2 p-5 rounded-3xl bg-white/95 backdrop-blur-2xl shadow-float border border-brand-border flex flex-col gap-3 text-sm">
          <button
            onClick={() => handleNav('home')}
            className={`p-2.5 text-left rounded-xl font-medium ${currentView === 'home' ? 'text-brand-orange bg-brand-light font-bold' : 'hover:bg-brand-light'}`}
          >
            Home
          </button>
          <button
            onClick={() => handleNav('about')}
            className={`p-2.5 text-left rounded-xl font-medium ${currentView === 'about' ? 'text-brand-orange bg-brand-light font-bold' : 'hover:bg-brand-light'}`}
          >
            About VillaNest
          </button>
          <button
            onClick={() => handleNav('services')}
            className={`p-2.5 text-left rounded-xl font-medium ${currentView === 'services' ? 'text-brand-orange bg-brand-light font-bold' : 'hover:bg-brand-light'}`}
          >
            Services & Pricing
          </button>
          <button
            onClick={() => handleNav('properties')}
            className={`p-2.5 text-left rounded-xl font-medium ${currentView === 'properties' ? 'text-brand-orange bg-brand-light font-bold' : 'hover:bg-brand-light'}`}
          >
            Properties
          </button>
          <button
            onClick={() => handleNav('contact')}
            className={`p-2.5 text-left rounded-xl font-medium ${currentView === 'contact' ? 'text-brand-orange bg-brand-light font-bold' : 'hover:bg-brand-light'}`}
          >
            Contact
          </button>
          <button
            onClick={() => handleNav('valuation')}
            className={`p-2.5 text-left rounded-xl font-medium ${currentView === 'valuation' ? 'text-brand-orange bg-brand-light font-bold' : 'hover:bg-brand-light'}`}
          >
            Free Valuation Page
          </button>
          <div className="pt-2">
            <Button
              size="md"
              className="w-full justify-center"
              onClick={() => handleNav('valuation')}
            >
              Free Valuation
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
