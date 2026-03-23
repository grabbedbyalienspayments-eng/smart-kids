import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

interface FooterProps {
  onBookVisit: () => void;
  onOpenLegal: (doc: string) => void;
}

const quickLinks = [
  { label: 'Acasă', href: '#home' },
  { label: 'Despre SMART KIDS', href: '#despre' },
  { label: 'Cicluri educaționale', href: '#cicluri' },
  { label: 'Facilități', href: '#facilitati' },
  { label: 'Echipa', href: '#echipa' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'Program & taxe', href: '#program' },
];

const legalLinks = [
  { label: 'Politica de Confidențialitate', href: '#politica-confidentialitate' },
  { label: 'Politica Cookies', href: '#politica-cookies' },
  { label: 'Termeni și Condiții', href: '#termeni-conditii' },
];

export default function Footer({ onBookVisit, onOpenLegal }: FooterProps) {
  const { ref, visible } = useScrollAnimation(0.05);

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#1E1C1A] pt-16 pb-0">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 sm:gap-12 pb-10 sm:pb-12 border-b border-white/10">
            {/* Col 1 — Brand */}
            <div className="lg:col-span-2">
              <img
                src="/images/f0a374c60298.webp"
                alt="SMART KIDS Logo"
                className="h-12 w-auto object-contain mb-5"
                loading="lazy"
              />
              <p className="text-white/50 text-sm leading-relaxed mb-6 max-w-sm">
                Instituție educațională privată din București, cu continuitate completă 
                — grădiniță, primar, gimnaziu și liceu teoretic în două sedii dedicate.
              </p>
              <div className="flex items-center gap-3 mb-6">
                {[
                  { icon: 'ri-facebook-fill', href: '#', label: 'Facebook' },
                  { icon: 'ri-instagram-line', href: '#', label: 'Instagram' },
                  { icon: 'ri-youtube-line', href: '#', label: 'YouTube' },
                ].map((social) => (
                  <a
                    key={social.icon}
                    href={social.href}
                    aria-label={social.label}
                    rel="nofollow"
                    className="w-9 h-9 flex items-center justify-center rounded-full border border-white/15 text-white/50 hover:text-[#F07339] hover:border-[#F07339] transition-all duration-200 cursor-pointer"
                  >
                    <i className={`${social.icon} text-sm`} />
                  </a>
                ))}
                <a
                  href="https://wa.me/40721000000"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  aria-label="WhatsApp"
                  className="w-9 h-9 flex items-center justify-center rounded-full border border-white/15 text-white/50 hover:text-green-400 hover:border-green-400 transition-all duration-200 cursor-pointer"
                >
                  <i className="ri-whatsapp-line text-sm" />
                </a>
              </div>
              <div className="flex flex-col gap-2">
                <a href="tel:+40721000000" className="flex items-center gap-2 text-sm text-white/60 hover:text-[#F07339] transition-colors cursor-pointer">
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-phone-line text-xs" /></span>
                  +40 721 000 000
                </a>
                <a href="mailto:contact@smartkids.ro" className="flex items-center gap-2 text-sm text-white/60 hover:text-[#F07339] transition-colors cursor-pointer">
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-mail-line text-xs" /></span>
                  contact@smartkids.ro
                </a>
                <a
                  href="https://maps.google.com/?q=Bucharest+Romania"
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-center gap-2 text-sm text-white/60 hover:text-[#F07339] transition-colors cursor-pointer"
                >
                  <span className="w-4 h-4 flex items-center justify-center"><i className="ri-map-pin-2-line text-xs" /></span>
                  Două sedii în București — Vezi pe hartă
                </a>
              </div>
            </div>

            {/* Col 2 — Navigare */}
            <div>
              <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-5">
                Navigare
              </p>
              <div className="flex flex-col gap-3">
                {quickLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="text-left text-sm text-white/60 hover:text-[#F07339] transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Col 3 — Legal + CTA */}
            <div>
              <p className="text-xs font-bold text-white/30 uppercase tracking-widest mb-5">
                Informații legale
              </p>
              <div className="flex flex-col gap-3 mb-8">
                {legalLinks.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => onOpenLegal(link.href.replace('#', ''))}
                    className="text-left text-sm text-white/60 hover:text-[#F07339] transition-colors duration-200 cursor-pointer"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
              <button
                onClick={onBookVisit}
                className="w-full py-3 bg-[#F07339] text-white font-semibold rounded-full text-sm hover:bg-[#d9622e] transition-colors cursor-pointer whitespace-nowrap"
              >
                Programează o vizită
              </button>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 py-5 sm:py-6 text-center sm:text-left">
            <p className="text-xs text-white/30">
              © {new Date().getFullYear()} SMART KIDS — Instituție educațională privată, București. Toate drepturile rezervate.
            </p>
            <a
              href="https://websiteon.ro/"
              target="_blank"
              rel="noopener noreferrer nofollow"
              className="text-xs text-white/25 hover:text-white/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              Website creat de WebsiteON →
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
