import { useState, useEffect } from 'react';

interface HeaderProps {
  onBookVisit: () => void;
}

const navItems = [
  { label: 'Acasă', href: '#home' },
  { label: 'Despre SMART KIDS', href: '#despre' },
  { label: 'Cicluri educaționale', href: '#cicluri' },
  { label: 'Facilități', href: '#facilitati' },
  { label: 'Echipa', href: '#echipa' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Program & taxe', href: '#program' },
  { label: 'Contact', href: '#contact' },
];

export default function Header({ onBookVisit }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docH = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      setScrolled(scrollTop > 60);
      setProgress(docH > 0 ? (scrollTop / docH) * 100 : 0);

      // Active section detection
      const sectionIds = navItems.map(i => i.href.slice(1));
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (!el) return;
    // Account for fixed header height (~72px on scroll, ~88px on top)
    const headerHeight = scrolled ? 72 : 88;
    const top = (el as HTMLElement).getBoundingClientRect().top + window.scrollY - headerHeight;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
      style={{
        background: scrolled ? 'rgba(255,255,255,0.96)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(240,115,57,0.08)' : 'none',
      }}
    >
      {/* ── Scroll progress bar ── */}
      {scrolled && (
        <div className="absolute bottom-0 left-0 h-[2px] pointer-events-none z-10 transition-all duration-150"
          style={{ width: `${progress}%`, background: 'linear-gradient(90deg, #F07339, #F7C948, #F5A97F)' }} />
      )}

      <div className="max-w-[1400px] mx-auto px-8">

        {/* ══════════════════
            MOBILE ROW
            ══════════════════ */}
        <div className="xl:hidden relative flex items-center justify-center">
          {/* Logo — always centered */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center cursor-pointer group"
            aria-label="SMART KIDS — înapoi sus"
          >
            <img
              src="/images/f0a374c60298.webp"
              alt="SMART KIDS"
              style={{
                height: scrolled ? '44px' : '88px',
                width: 'auto',
                objectFit: 'contain',
                transition: 'height 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            />
          </button>

          {/* Hamburger — absolute right */}
          <button
            className={`absolute right-0 p-2 rounded-lg cursor-pointer ${scrolled ? 'text-gray-700' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <i className={`text-xl ${menuOpen ? 'ri-close-line' : 'ri-menu-line'}`} />
          </button>
        </div>

        {/* ══════════════════
            DESKTOP ROW
            ══════════════════ */}
        <div className="hidden xl:flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center cursor-pointer flex-shrink-0 group"
            aria-label="SMART KIDS — înapoi sus"
          >
            <img
              src="/images/f0a374c60298.webp"
              alt="SMART KIDS"
              style={{
                height: scrolled ? '44px' : '88px',
                width: 'auto',
                objectFit: 'contain',
                transition: 'height 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="group-hover:scale-105 transition-transform duration-300"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.slice(1);
              return (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap ${
                    scrolled
                      ? isActive ? 'text-[#F07339]' : 'text-gray-600 hover:text-[#F07339]'
                      : isActive ? 'text-white' : 'text-white/75 hover:text-white'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3 right-3 h-px rounded-full"
                      style={{ background: 'linear-gradient(90deg, #F07339, #F7C948)' }} />
                  )}
                </button>
              );
            })}
          </nav>

          {/* CTA */}
          <button
            onClick={onBookVisit}
            className="relative overflow-hidden flex items-center gap-2 px-5 py-2.5 text-white text-sm font-bold rounded-full cursor-pointer whitespace-nowrap shimmer-btn ml-4 transition-all duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)' }}
          >
            <span className="w-4 h-4 flex items-center justify-center">
              <i className="ri-calendar-2-line text-sm" />
            </span>
            Programează o vizită
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="xl:hidden bg-white border-t border-orange-50 shadow-lg">
          <div className="px-6 py-4 flex flex-col gap-1 max-h-[calc(100vh-80px)] overflow-y-auto">
            {navItems.map((item) => (
              <button key={item.href} onClick={() => handleNavClick(item.href)}
                className="text-left px-4 py-3.5 text-sm font-medium text-gray-700 hover:text-[#F07339] hover:bg-orange-50 rounded-xl transition-colors cursor-pointer min-h-[52px] flex items-center">
                {item.label}
              </button>
            ))}
            <button
              onClick={() => { setMenuOpen(false); onBookVisit(); }}
              className="mt-3 w-full px-5 py-3.5 text-white text-sm font-bold rounded-full cursor-pointer whitespace-nowrap min-h-[52px]"
              style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)' }}
            >
              Programează o vizită
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
