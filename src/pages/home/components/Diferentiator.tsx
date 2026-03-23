import { useEffect, useRef, useState } from 'react';

interface DiferentiatorProps {
  onBookVisit: () => void;
}

export default function Diferentiator({ onBookVisit }: DiferentiatorProps) {
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      rafRef.current = requestAnimationFrame(() => setScrollY(window.scrollY));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0 });
    if (sectionRef.current) obs.observe(sectionRef.current);

    return () => { window.removeEventListener('scroll', handleScroll); cancelAnimationFrame(rafRef.current); obs.disconnect(); };
  }, []);

  const sectionTop = sectionRef.current?.offsetTop ?? 0;
  const parallaxOffset = isMobile ? 0 : (scrollY - sectionTop) * 0.25;

  const stages = ['Grădiniță', 'Primar', 'Gimnaziu', 'Liceu'];

  return (
    <section ref={sectionRef} className="relative overflow-hidden pt-5 sm:pt-0 sm:min-h-screen sm:flex sm:items-center">
      {/* Parallax image */}
      <div className="absolute inset-0"
        style={{ transform: `translateY(${parallaxOffset}px)`, willChange: 'transform' }}>
        <img
          src="/images/diff1.webp"
          alt="Comunitate SMART KIDS"
          className="w-full h-full object-cover object-center scale-110"
          loading="lazy"
        />
      </div>

      {/* Multi-layer overlay */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(160deg, rgba(28,18,10,0.88) 0%, rgba(28,18,10,0.75) 50%, rgba(28,18,10,0.65) 100%)' }} />
      <div className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 50% 50%, rgba(240,115,57,0.08) 0%, transparent 70%)' }} />

      {/* Decorative geometric rings */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-white/5 pointer-events-none"
        style={{ animation: 'spin-slow 40s linear infinite' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white/5 pointer-events-none"
        style={{ animation: 'spin-slow 30s linear infinite reverse' }} />

      {/* Decorative border frame — smaller on mobile */}
      <div className="absolute inset-3 sm:inset-8 border border-white/8 rounded-3xl pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full pt-14 pb-14 sm:py-28">
        <div
          className="max-w-4xl mx-auto px-4 sm:px-8 text-center"
          style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateY(0)' : 'translateY(60px)',
            transition: 'all 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <div className="flex items-center justify-center gap-3 sm:gap-4 mb-6 sm:mb-8">
            <div className="h-px w-10 sm:w-16" style={{ background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.3))' }} />
            <span className="text-white/50 text-xs font-bold uppercase tracking-[0.15em] sm:tracking-[0.25em]">Diferențiator SMART KIDS</span>
            <div className="h-px w-10 sm:w-16" style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.3), transparent)' }} />
          </div>

          <h2 className="font-playfair font-bold leading-tight mb-6 sm:mb-8">
            <span className="block text-3xl sm:text-4xl lg:text-6xl xl:text-7xl text-white">Continuitate educațională</span>
            <em className="not-italic block text-3xl sm:text-4xl lg:text-6xl xl:text-7xl mt-2"
              style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              într-un singur loc
            </em>
          </h2>

          <p className="text-white/70 text-base sm:text-xl leading-relaxed max-w-2xl mx-auto mb-8 sm:mb-10">
            Copilul tău intră în grădiniță, crește în aceeași comunitate și absolvă liceul 
            alături de aceiași colegi și profesori. Fără rupturi. Fără readaptări.
          </p>

          {/* Continuity pillars — 2x2 on mobile, flex-wrap on desktop */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2 sm:gap-4 mb-8 sm:mb-12 max-w-xs sm:max-w-none mx-auto">
            {[
              { icon: 'ri-route-line', text: 'Un singur parcurs educațional' },
              { icon: 'ri-group-line', text: 'Aceeași comunitate' },
              { icon: 'ri-heart-pulse-line', text: 'Stabilitate emoțională reală' },
              { icon: 'ri-parent-line', text: 'Claritate totală pentru părinți' },
            ].map((p) => (
              <div key={p.text}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl sm:rounded-full justify-center sm:justify-start"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', backdropFilter: 'blur(8px)' }}>
                <div className="w-5 h-5 flex items-center justify-center flex-shrink-0">
                  <i className={`${p.icon} text-xs`} style={{ color: '#F07339' }} />
                </div>
                <span className="text-white/75 text-xs font-medium leading-tight text-center sm:text-left">{p.text}</span>
              </div>
            ))}
          </div>

          {/* Journey stages — simplified for mobile */}
          <div className="hidden sm:flex items-center justify-center gap-4 flex-wrap mb-14">
            {stages.map((stage, idx) => (
              <div key={stage} className="flex items-center gap-4">
                <div
                  className="px-5 py-2.5 rounded-full font-semibold text-sm transition-all duration-300 cursor-default"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: 'white', backdropFilter: 'blur(8px)' }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.background = 'linear-gradient(135deg, #F07339, #F7C948)';
                    (e.currentTarget as HTMLElement).style.border = '1px solid transparent';
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)';
                    (e.currentTarget as HTMLElement).style.border = '1px solid rgba(255,255,255,0.2)';
                  }}
                >
                  {stage}
                </div>
                {idx < stages.length - 1 && (
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full" style={{ background: '#F07339' }} />
                    <div className="w-6 h-px" style={{ background: 'linear-gradient(90deg, #F07339, #F7C948)' }} />
                    <div className="w-2 h-2 rounded-full" style={{ background: '#F7C948' }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile stages — vertical stacked path */}
          <div className="sm:hidden flex flex-col items-center mb-10 mx-auto" style={{ maxWidth: '220px' }}>
            {stages.map((stage, idx) => (
              <div key={stage} className="flex flex-col items-center w-full">
                <div className="w-full flex items-center justify-center px-6 py-3 rounded-full font-semibold text-sm text-white"
                  style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(8px)' }}>
                  {stage}
                </div>
                {idx < stages.length - 1 && (
                  <div className="flex flex-col items-center py-1.5">
                    <div className="w-0.5 h-4 rounded-full" style={{ background: 'linear-gradient(to bottom, #F07339, #F7C948)' }} />
                    <div className="w-2 h-2 rounded-full my-0.5" style={{ background: '#F7C948' }} />
                    <div className="w-0.5 h-4 rounded-full" style={{ background: 'linear-gradient(to bottom, #F7C948, #F07339)' }} />
                  </div>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={onBookVisit}
            className="relative overflow-hidden inline-flex items-center gap-3 px-8 sm:px-12 py-4 sm:py-5 font-bold text-white rounded-full cursor-pointer whitespace-nowrap shimmer-btn text-base transition-all duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)' }}
          >
            <span className="w-5 h-5 flex items-center justify-center"><i className="ri-calendar-2-line" /></span>
            Programează o vizită
          </button>
        </div>
      </div>

      {/* SVG wave bottom into CtaFinalSection (warm cream) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,28 C180,0 540,56 720,28 C900,0 1260,48 1440,20 L1440,56 L0,56 Z" fill="#FFF4EC" />
        </svg>
      </div>
    </section>
  );
}
