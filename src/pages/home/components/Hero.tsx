import { useEffect, useRef, useState } from 'react';
import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

interface HeroProps {
  onBookVisit: () => void;
}

const LEFT_NODES = [
  { label: 'Grădiniță', sub: '3–6 ani', color: '#F07339', icon: 'ri-seedling-line' },
  { label: 'Primar', sub: '6–10 ani', color: '#6BAF65', icon: 'ri-book-open-line' },
  { label: 'Gimnaziu', sub: '11–14 ani', color: '#E8A83A', icon: 'ri-flask-line' },
  { label: 'Liceu', sub: '15–18 ani', color: '#C47D3A', icon: 'ri-graduation-cap-line' },
];

export default function Hero({ onBookVisit }: HeroProps) {
  const { ref, visible } = useScrollAnimation(0.05);
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [activeNode, setActiveNode] = useState(0);
  const rafRef = useRef<number>(0);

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
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveNode(n => (n + 1) % LEFT_NODES.length);
    }, 1800);
    return () => clearInterval(interval);
  }, []);

  const handleDiscover = () => {
    document.querySelector('#cicluri')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative overflow-hidden bg-[#17100A]">

      {/* ── Parallax background image ── */}
      <div
        className="absolute inset-0"
        style={{ transform: isMobile ? 'none' : `translateY(${scrollY * 0.35}px)`, willChange: 'transform' }}
      >
        <img
          src="/images/hero1.webp"
          alt="SMART KIDS"
          className="w-full h-full object-cover object-center scale-110"
          loading="eager"
        />
      </div>

      {/* ── DESKTOP overlays: very dark on left, lighter on right ── */}
      <div className="hidden sm:block absolute inset-0"
        style={{ background: 'linear-gradient(100deg, #17100A 0%, #17100A 38%, rgba(23,16,10,0.92) 52%, rgba(23,16,10,0.55) 70%, rgba(23,16,10,0.40) 100%)' }} />
      <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#17100A]/90 via-transparent to-[#17100A]/50" />
      {/* Extra left-side depth */}
      <div className="hidden sm:block absolute inset-y-0 left-0 w-[45%]"
        style={{ background: 'linear-gradient(90deg, rgba(23,16,10,0.35) 0%, transparent 100%)' }} />
      {/* Right side subtle darkening so cards are readable */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[30%]"
        style={{ background: 'linear-gradient(270deg, rgba(23,16,10,0.55) 0%, transparent 100%)' }} />

      {/* ── MOBILE overlay ── */}
      <div className="sm:hidden absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, rgba(23,16,10,0.88) 0%, rgba(23,16,10,0.60) 30%, rgba(23,16,10,0.70) 65%, rgba(23,16,10,0.98) 100%)' }} />

      {/* ══════════════════════════════════════════════════
          DESKTOP LEFT SIDE — CRAZY PREMIUM DECORATIVES
          ══════════════════════════════════════════════════ */}

      {/* Vertical progress rail — far left */}
      <div className="hidden sm:flex absolute left-8 lg:left-12 top-1/2 -translate-y-1/2 flex-col items-center gap-0 z-20"
        style={{ height: '320px' }}>
        {/* Top cap */}
        <div className="w-px flex-1" style={{ background: 'linear-gradient(to bottom, transparent, rgba(240,115,57,0.6))' }} />
        {/* Nodes */}
        {LEFT_NODES.map((node, i) => (
          <div key={node.label} className="flex flex-col items-center">
            {/* Connecting line between nodes */}
            {i > 0 && (
              <div className="w-px"
                style={{
                  height: '44px',
                  background: activeNode >= i
                    ? `linear-gradient(to bottom, ${LEFT_NODES[i - 1].color}, ${node.color})`
                    : 'rgba(255,255,255,0.12)',
                  transition: 'background 0.6s ease',
                }} />
            )}
            {/* Node */}
            <div className="relative flex items-center group cursor-default">
              {/* Outer pulse ring */}
              {activeNode === i && (
                <div className="absolute rounded-full animate-ping"
                  style={{ width: '24px', height: '24px', background: `${node.color}30`, top: '-4px', left: '-4px' }} />
              )}
              {/* Main dot */}
              <div
                className="relative z-10 rounded-full flex items-center justify-center transition-all duration-500 flex-shrink-0"
                style={{
                  width: activeNode === i ? '16px' : '10px',
                  height: activeNode === i ? '16px' : '10px',
                  background: activeNode === i
                    ? `radial-gradient(circle, white 20%, ${node.color} 70%)`
                    : `rgba(255,255,255,0.25)`,
                  boxShadow: activeNode === i ? `0 0 16px 6px ${node.color}60` : 'none',
                }}
              />
              {/* Floating label to the right of dot */}
              <div
                className="absolute left-6 whitespace-nowrap transition-all duration-400 pointer-events-none"
                style={{
                  opacity: activeNode === i ? 1 : 0,
                  transform: activeNode === i ? 'translateX(0)' : 'translateX(-6px)',
                }}
              >
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full"
                  style={{ background: `${node.color}22`, border: `1px solid ${node.color}50`, backdropFilter: 'blur(8px)' }}>
                  <i className={`${node.icon} text-xs`} style={{ color: node.color }} />
                  <span className="text-white text-xs font-semibold">{node.label}</span>
                  <span className="text-white/40 text-[10px]">{node.sub}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
        {/* Bottom cap */}
        <div className="w-px" style={{ height: '30px', background: 'linear-gradient(to bottom, rgba(196,125,58,0.6), transparent)' }} />
      </div>

      {/* Floating glassmorphism STAT CARDS — right side, BIG */}
      <div className="hidden lg:block absolute right-[7%] xl:right-[8%] z-20"
        style={{ top: '18%', animation: 'float-slow 9s ease-in-out infinite' }}>
        <div className="flex items-center gap-4 px-5 py-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(20px)', minWidth: '180px' }}>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, rgba(240,115,57,0.5), rgba(240,115,57,0.2))' }}>
            <i className="ri-award-line text-xl" style={{ color: '#F07339' }} />
          </div>
          <div>
            <p className="text-white text-2xl font-bold font-playfair leading-none">15+</p>
            <p className="text-white/60 text-sm mt-1 font-medium">ani experiență</p>
          </div>
        </div>
      </div>

      <div className="hidden lg:block absolute right-[5%] xl:right-[6%] z-20"
        style={{ top: '40%', animation: 'float-medium 7s ease-in-out infinite 1.2s' }}>
        <div className="flex items-center gap-4 px-5 py-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(20px)', minWidth: '200px' }}>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, rgba(107,175,101,0.5), rgba(107,175,101,0.2))' }}>
            <i className="ri-group-line text-xl" style={{ color: '#6BAF65' }} />
          </div>
          <div>
            <p className="text-white text-2xl font-bold font-playfair leading-none">600+</p>
            <p className="text-white/60 text-sm mt-1 font-medium">elevi în București</p>
          </div>
        </div>
      </div>

      <div className="hidden lg:block absolute right-[8%] xl:right-[9%] z-20"
        style={{ top: '62%', animation: 'float-slow 11s ease-in-out infinite 2.5s' }}>
        <div className="flex items-center gap-4 px-5 py-4 rounded-2xl"
          style={{ background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.18)', backdropFilter: 'blur(20px)', minWidth: '180px' }}>
          <div className="w-12 h-12 flex items-center justify-center rounded-xl flex-shrink-0" style={{ background: 'linear-gradient(135deg, rgba(247,201,72,0.5), rgba(247,201,72,0.2))' }}>
            <i className="ri-shield-check-line text-xl" style={{ color: '#F7C948' }} />
          </div>
          <div>
            <p className="text-white text-2xl font-bold font-playfair leading-none">4</p>
            <p className="text-white/60 text-sm mt-1 font-medium">cicluri complete</p>
          </div>
        </div>
      </div>

      {/* Geometric accent shapes — left side */}
      <div className="hidden lg:block absolute z-10 pointer-events-none"
        style={{ left: '4%', top: '12%', width: '48px', height: '48px', border: '1.5px solid rgba(240,115,57,0.25)', borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%', animation: 'border-dance 8s ease-in-out infinite' }} />
      <div className="hidden lg:block absolute z-10 pointer-events-none"
        style={{ left: '7%', bottom: '18%', width: '32px', height: '32px', border: '1px solid rgba(247,201,72,0.3)', borderRadius: '50%', animation: 'float-fast 4s ease-in-out infinite 0.7s' }} />
      <div className="hidden sm:block absolute z-10 pointer-events-none"
        style={{ left: '3%', top: '72%', width: '6px', height: '6px', background: '#F07339', borderRadius: '50%', opacity: 0.7, animation: 'pulse-glow 2.5s ease-in-out infinite' }} />
      <div className="hidden sm:block absolute z-10 pointer-events-none"
        style={{ left: '5%', top: '80%', width: '4px', height: '4px', background: '#F7C948', borderRadius: '50%', opacity: 0.5, animation: 'pulse-glow 3s ease-in-out infinite 1s' }} />

      {/* Vertical decorative text — far RIGHT, rotated */}
      <div className="hidden xl:flex absolute right-1 z-20 items-center gap-2"
        style={{ top: '78%', transform: 'translateY(-50%) rotate(90deg)', transformOrigin: 'center center' }}>
        <div className="w-6 h-px" style={{ background: 'rgba(240,115,57,0.5)' }} />
        <span className="text-white/25 text-[9px] font-bold uppercase tracking-[0.3em] whitespace-nowrap">Smart Kids · Est. 2009</span>
        <div className="w-6 h-px" style={{ background: 'rgba(240,115,57,0.5)' }} />
      </div>

      {/* ── Right side floating blobs (desktop only) ── */}
      <div className="hidden sm:block absolute top-1/4 right-[10%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,115,57,0.18) 0%, transparent 70%)', animation: 'float-slow 8s ease-in-out infinite' }} />
      <div className="hidden md:block absolute top-[55%] right-[28%] w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(247,201,72,0.14) 0%, transparent 70%)', animation: 'float-medium 6s ease-in-out infinite 1s' }} />
      <div className="hidden lg:block absolute top-1/2 right-[18%] -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-white/5 pointer-events-none"
        style={{ animation: 'spin-slow 30s linear infinite' }}>
        <div className="absolute top-0 left-1/2 w-3 h-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F07339]/60" />
        <div className="absolute bottom-0 left-1/2 w-2 h-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#F7C948]/50" />
      </div>

      {/* ── DESKTOP Content ── */}
      <div className="hidden sm:flex relative z-10 min-h-screen items-center">
        <div className="max-w-[1400px] mx-auto px-8 pt-32 pb-24 w-full pl-24 lg:pl-28">
          <div
            ref={ref}
            className="max-w-[640px] ml-auto mr-[30%]"
            style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(50px)', transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full mb-10 border border-white/10 bg-white/5 backdrop-blur-sm">
              <div className="w-1.5 h-1.5 rounded-full bg-[#F07339] animate-pulse" />
              <span className="text-white/70 text-xs font-semibold uppercase tracking-[0.2em]">
                Instituție Educațională Privată · București
              </span>
            </div>

            <div className="overflow-visible pb-2 mb-8">
              <h1 className="font-playfair overflow-visible" style={{ lineHeight: '1.12' }}>
                <span className="block text-5xl lg:text-7xl xl:text-8xl font-bold text-white"
                  style={{ textShadow: '0 0 80px rgba(240,115,57,0.2)', paddingTop: '4px' }}>
                  Educație
                </span>
                <span className="block text-5xl lg:text-7xl xl:text-8xl font-bold text-white">completă</span>
                <em className="block text-4xl lg:text-6xl xl:text-7xl font-bold mt-3 pb-2"
                  style={{ background: 'linear-gradient(135deg, #F07339 0%, #F7C948 50%, #F5A97F 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  pentru copilul tău.
                </em>
              </h1>
            </div>

            <div className="flex items-center gap-4 mb-7">
              <div className="h-px w-16 bg-gradient-to-r from-[#F07339] to-transparent" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#F07339]" />
            </div>

            <p className="text-white/65 text-lg leading-relaxed mb-11 max-w-[520px]">
              De la primii pași în grădiniță până la absolvirea liceului — un parcurs
              educațional stabil, într-un mediu sigur și prietenos.
            </p>

            <div className="flex flex-wrap gap-4">
              <button onClick={onBookVisit}
                className="relative overflow-hidden inline-flex items-center gap-3 px-8 py-4 font-bold text-white rounded-full cursor-pointer whitespace-nowrap shimmer-btn"
                style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)', transition: 'transform 0.2s', minHeight: '52px' }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1.05)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'scale(1)'; }}
              >
                <span className="w-5 h-5 flex items-center justify-center"><i className="ri-calendar-2-line" /></span>
                Programează o vizită
              </button>
              <button onClick={handleDiscover}
                className="inline-flex items-center gap-3 px-8 py-4 font-semibold text-white rounded-full border border-white/20 bg-white/5 backdrop-blur-sm cursor-pointer whitespace-nowrap transition-all duration-300 hover:bg-white/12 hover:border-white/35"
                style={{ minHeight: '52px' }}>
                Descoperă ciclurile
                <span className="w-5 h-5 flex items-center justify-center"><i className="ri-arrow-down-line" /></span>
              </button>
            </div>

            <div className="flex flex-wrap gap-4 mt-14">
              {[{ val: '15+', label: 'ani experiență' }, { val: '600+', label: 'elevi' }, { val: '4', label: 'cicluri complete' }].map(s => (
                <div key={s.val} className="glass-card rounded-2xl px-6 py-4 flex items-center gap-3" style={{ minHeight: '60px', minWidth: '100px' }}>
                  <span className="font-playfair text-2xl font-bold text-gradient-warm leading-none">{s.val}</span>
                  <span className="text-white/50 text-xs font-medium leading-tight">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── MOBILE Content — premium redesign ── */}
      <div className="sm:hidden relative z-10 flex flex-col">
        {/* Main content area */}
        <div className="flex flex-col px-5 pb-6 pt-44">
          {/* Pill badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 border border-white/15 bg-white/6 backdrop-blur-sm w-fit">
            <div className="w-1.5 h-1.5 rounded-full bg-[#F07339] animate-pulse" />
            <span className="text-white/65 text-[10px] font-bold uppercase tracking-[0.18em]">
              Instituție Privată · București
            </span>
          </div>

          {/* Headline */}
          <div className="mb-5">
            <h1 className="font-playfair font-bold" style={{ lineHeight: '1.08' }}>
              <span className="block text-[42px] text-white" style={{ textShadow: '0 2px 40px rgba(0,0,0,0.7)', paddingTop: '4px' }}>Educație</span>
              <span className="block text-[42px] text-white" style={{ textShadow: '0 2px 40px rgba(0,0,0,0.7)' }}>completă</span>
              <em className="block text-[34px] font-bold mt-2 pb-2"
                style={{ background: 'linear-gradient(135deg, #F7C948, #F07339)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                pentru copilul tău.
              </em>
            </h1>
          </div>

          {/* Accent line */}
          <div className="flex items-center gap-3 mb-5">
            <div className="h-px w-10 bg-gradient-to-r from-[#F07339] to-transparent" />
            <div className="w-1 h-1 rounded-full bg-[#F07339]" />
          </div>

          {/* Subtitle */}
          <p className="text-white/70 text-[15px] leading-relaxed mb-8" style={{ maxWidth: '320px' }}>
            De la grădiniță până la liceu — un singur mediu stabil, fără schimbări bruște.
          </p>

          {/* CTAs */}
          <div className="flex flex-col gap-3 mb-6">
            <button onClick={onBookVisit}
              className="relative overflow-hidden w-full flex items-center justify-center gap-3 px-6 py-4 font-bold text-white rounded-2xl cursor-pointer whitespace-nowrap shimmer-btn"
              style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)', minHeight: '56px', fontSize: '15px' }}>
              <span className="w-5 h-5 flex items-center justify-center"><i className="ri-calendar-2-line" /></span>
              Programează o vizită
            </button>
            <button onClick={handleDiscover}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold text-white rounded-2xl border border-white/20 bg-white/8 backdrop-blur-sm cursor-pointer transition-all duration-300"
              style={{ minHeight: '48px', fontSize: '14px' }}>
              Descoperă ciclurile
              <i className="ri-arrow-down-line text-sm" />
            </button>
          </div>

          {/* Mini cycle pills */}
          <div className="flex gap-2 flex-wrap mb-4">
            {LEFT_NODES.map((node, i) => (
              <div key={i} className="flex items-center gap-1.5 px-2.5 py-1 rounded-full"
                style={{ background: `${node.color}20`, border: `1px solid ${node.color}40` }}>
                <i className={`${node.icon} text-[10px]`} style={{ color: node.color }} />
                <span className="text-white/70 text-[10px] font-medium">{node.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Stats glass bar */}
        <div className="px-4 pb-28">
          <div className="flex items-center justify-around overflow-hidden rounded-2xl"
            style={{ background: 'rgba(23,16,10,0.65)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,0.10)' }}>
            {[{ val: '15+', label: 'ani' }, { val: '600+', label: 'elevi' }, { val: '4', label: 'cicluri' }].map((s, i) => (
              <div key={s.val} className="flex-1 flex flex-col items-center py-4"
                style={{ borderRight: i < 2 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}>
                <span className="font-playfair text-2xl font-bold"
                  style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.val}</span>
                <span className="text-white/40 text-[10px] font-medium mt-0.5">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom separator — SVG wave ── */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,28 C240,0 480,56 720,28 C960,0 1200,56 1440,28 L1440,56 L0,56 Z" fill="#FDF8F3" />
        </svg>
      </div>

      {/* ── Scroll indicator — desktop only ── */}
      <div className="hidden sm:flex absolute bottom-10 left-[48px] z-10 flex-col items-center gap-2"
        style={{ animation: 'float-fast 2.5s ease-in-out infinite' }}>
        <div className="w-px h-8 bg-gradient-to-b from-transparent to-white/40" />
        <div className="w-4 h-4 flex items-center justify-center text-white/40">
          <i className="ri-arrow-down-s-line" />
        </div>
      </div>
    </section>
  );
}
