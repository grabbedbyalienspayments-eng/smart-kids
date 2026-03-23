import { useState, useEffect } from 'react';
import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

interface ContinuitateEducationalaProps {
  onBookVisit: () => void;
}

const cycles = [
  {
    num: '01', icon: 'ri-seedling-line', title: 'Grădiniță', age: '3 – 6 ani',
    tagline: 'Primii pași într-un mediu sigur și prietenos',
    description: 'Un mediu cald și jucăuș unde copiii descoperă lumea prin joc, explorare și primele prietenii.',
    color: '#F07339', colorLight: '#FEF0E9', colorMid: 'rgba(240,115,57,0.12)',
  },
  {
    num: '02', icon: 'ri-book-open-line', title: 'Școală primară', age: '6 – 10 ani',
    tagline: 'Bază solidă pentru învățare și formare',
    description: 'Fundații solide în matematică, lectură și științe, cu profesori dedicați și curriculum național.',
    color: '#6BAF65', colorLight: '#EEF7ED', colorMid: 'rgba(107,175,101,0.12)',
  },
  {
    num: '03', icon: 'ri-flask-line', title: 'Gimnaziu', age: '11 – 14 ani',
    tagline: 'Dezvoltare academică și personală într-un mediu stabil',
    description: 'Dezvoltare academică și personală echilibrată, cu activități practice și proiecte creative.',
    color: '#E8A83A', colorLight: '#FEF6E7', colorMid: 'rgba(232,168,58,0.12)',
  },
  {
    num: '04', icon: 'ri-graduation-cap-line', title: 'Liceu teoretic', age: '15 – 18 ani',
    tagline: 'Pregătire serioasă pentru maturizare și următorul pas',
    description: 'Pregătire completă pentru bacalaureat și viitorul academic, într-o comunitate stabilă.',
    color: '#C47D3A', colorLight: '#FBF1E8', colorMid: 'rgba(196,125,58,0.12)',
  },
];

const entryTransforms = [
  (v: boolean) => v ? 'translateX(0) translateY(0)' : 'translateX(-80px) translateY(20px)',
  (v: boolean) => v ? 'translateX(0) translateY(0)' : 'translateX(-20px) translateY(80px)',
  (v: boolean) => v ? 'translateX(0) translateY(0)' : 'translateX(20px) translateY(80px)',
  (v: boolean) => v ? 'translateX(0) translateY(0)' : 'translateX(80px) translateY(20px)',
];

const segmentColors = [
  { from: '#F07339', to: '#6BAF65' },
  { from: '#6BAF65', to: '#E8A83A' },
  { from: '#E8A83A', to: '#C47D3A' },
];

export default function ContinuitateEducationala({ onBookVisit }: ContinuitateEducationalaProps) {
  const header = useScrollAnimation(0.1);
  const c0 = useScrollAnimation(0.2);
  const c1 = useScrollAnimation(0.2);
  const c2 = useScrollAnimation(0.2);
  const c3 = useScrollAnimation(0.2);
  const [hovered, setHovered] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 1024);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const cardAnims = [c0, c1, c2, c3];
  const lineVisible = c0.visible;

  const isDotActive = (idx: number) => hovered === idx;
  const isSegmentActive = (segIdx: number) => hovered === segIdx || hovered === segIdx + 1;

  return (
    <section id="cicluri" className="relative pt-5 pb-16 sm:py-28 bg-white overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(ellipse, rgba(247,201,72,0.15) 0%, transparent 70%)' }} />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
        {/* ── Header ── */}
        <div
          ref={header.ref}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 sm:gap-8 mb-6 lg:mb-20"
          style={{ opacity: header.visible ? 1 : 0, transform: header.visible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          <div className="lg:max-w-xl overflow-visible">
            <div className="flex items-center gap-3 mb-3 sm:mb-4">
              <div className="w-8 h-1 rounded-full" style={{ background: 'linear-gradient(90deg, #F07339, #F7C948)' }} />
              <span className="text-[#F07339] text-xs font-bold uppercase tracking-[0.2em]">Continuitate educațională</span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 overflow-visible pb-2" style={{ lineHeight: '1.1' }}>
              Un parcurs{' '}
              <span style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                complet
              </span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm sm:text-base leading-relaxed lg:max-w-xs">
            Fără schimbări bruște. Aceeași comunitate, de la 3 la 18 ani.
          </p>
        </div>

        {/* ══════════════════════════════
            MOBILE LAYOUT — Clean rebuild
            ══════════════════════════════ */}
        <div className="lg:hidden flex flex-col gap-4">
          {cycles.map((cycle, idx) => {
            const anim = cardAnims[idx];
            return (
              <div
                key={cycle.title}
                ref={isMobile ? undefined : anim.ref}
                className="flex gap-4 rounded-2xl p-4"
                style={{
                  background: cycle.colorLight,
                  border: `1px solid ${cycle.color}25`,
                  opacity: 1,
                  transform: 'none',
                  transition: 'none',
                }}
              >
                {/* Left: number + color bar */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div
                    className="w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
                    style={{ background: cycle.color }}>
                    <i className={`${cycle.icon} text-white text-base`} />
                  </div>
                  {idx < cycles.length - 1 && (
                    <div className="w-0.5 flex-1 mt-2 min-h-[20px] rounded-full"
                      style={{ background: `linear-gradient(to bottom, ${cycle.color}60, ${cycles[idx + 1].color}40)` }} />
                  )}
                </div>

                {/* Right: content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-wider"
                      style={{ color: cycle.color }}>
                      ETAPA {cycle.num}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-white"
                      style={{ background: cycle.color }}>
                      {cycle.age}
                    </span>
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-gray-900 mb-1 leading-tight">
                    {cycle.title}
                  </h3>
                  <p className="text-xs font-semibold mb-2 leading-snug" style={{ color: cycle.color }}>
                    {cycle.tagline}
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {cycle.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* ══════════════════════════════════════
            DESKTOP LAYOUT — Full cards + timeline
            ══════════════════════════════════════ */}
        <div className="hidden lg:block relative">
          {/* Desktop-only animated connecting line + dots */}
          <div className="relative z-20 mb-0" style={{ height: '44px' }}>
            {[0, 1, 2].map((segIdx) => {
              const active = isSegmentActive(segIdx);
              const leftPct = 12.5 + segIdx * 25;
              const widthPct = 25;
              return (
                <div key={segIdx}
                  className="absolute top-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ left: `${leftPct}%`, width: `${widthPct}%`, height: '3px' }}>
                  <div className="absolute inset-0 rounded-full" style={{ background: 'rgba(0,0,0,0.07)' }} />
                  <div
                    className="absolute inset-0 rounded-full transition-all duration-700 origin-left"
                    style={{
                      background: `linear-gradient(90deg, ${segmentColors[segIdx].from}, ${segmentColors[segIdx].to})`,
                      opacity: lineVisible ? (active ? 1 : 0.35) : 0,
                      transform: lineVisible ? 'scaleX(1)' : 'scaleX(0)',
                      transition: `transform 0.8s cubic-bezier(0.22,1,0.36,1) ${0.4 + segIdx * 0.25}s, opacity 0.4s ease`,
                      boxShadow: active ? `0 0 16px 4px ${segmentColors[segIdx].from}60, 0 0 6px 1px ${segmentColors[segIdx].to}50` : 'none',
                    }}
                  />
                  {lineVisible && (
                    <div
                      className="absolute top-1/2 -translate-y-1/2 rounded-full pointer-events-none"
                      style={{
                        width: '8px', height: '8px',
                        background: `radial-gradient(circle, white 0%, ${segmentColors[segIdx].from} 60%, transparent 100%)`,
                        animation: `travel-seg 2.5s linear infinite ${segIdx * 0.83}s`,
                        opacity: active ? 1 : 0.5,
                      }}
                    />
                  )}
                </div>
              );
            })}

            {cycles.map((cycle, idx) => {
              const active = isDotActive(idx);
              const leftPct = 12.5 + idx * 25;
              return (
                <div key={idx}
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center"
                  style={{ left: `${leftPct}%` }}>
                  <div className="absolute rounded-full pointer-events-none"
                    style={{ width: active ? '48px' : '0px', height: active ? '48px' : '0px', border: `1px solid ${cycle.color}`, opacity: active ? 0.25 : 0, transition: 'all 0.4s cubic-bezier(0.34,1.56,0.64,1)', animation: active ? `ring-pulse 1.8s ease-out infinite 0.2s` : 'none' }} />
                  <div className="absolute rounded-full pointer-events-none"
                    style={{ width: active ? '36px' : '0px', height: active ? '36px' : '0px', border: `1.5px solid ${cycle.color}`, opacity: active ? 0.4 : 0, transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)', animation: active ? `ring-pulse 1.8s ease-out infinite` : 'none' }} />
                  <div className="relative rounded-full flex items-center justify-center transition-all duration-300"
                    style={{ width: active ? '26px' : '18px', height: active ? '26px' : '18px', background: active ? `radial-gradient(circle, white 0%, ${cycle.color} 60%)` : cycle.color, boxShadow: active ? `0 0 20px 6px ${cycle.color}70, 0 0 8px 2px ${cycle.color}90` : `0 0 6px 1px ${cycle.color}50`, transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)' }}>
                    <div className="rounded-full bg-white transition-all duration-300" style={{ width: active ? '8px' : '6px', height: active ? '8px' : '6px' }} />
                  </div>
                  <div className="absolute top-[calc(100%+6px)] text-center pointer-events-none transition-all duration-300 whitespace-nowrap"
                    style={{ opacity: active ? 1 : 0, transform: active ? 'translateY(0) scale(1)' : 'translateY(-4px) scale(0.9)' }}>
                    <span className="text-[10px] font-bold uppercase tracking-widest" style={{ color: cycle.color }}>{cycle.title}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-4 gap-6 lg:pt-3">
            {cycles.map((cycle, idx) => {
              const anim = cardAnims[idx];
              const isHovered = hovered === idx;
              return (
                <div key={cycle.title} ref={anim.ref}
                  className="relative group cursor-default"
                  style={{ opacity: anim.visible ? 1 : 0, transform: entryTransforms[idx](anim.visible), transition: `opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 180}ms, transform 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 180}ms` }}
                  onMouseEnter={() => setHovered(idx)}
                  onMouseLeave={() => setHovered(null)}>
                  <div className="absolute -top-4 -right-3 font-playfair font-bold leading-none pointer-events-none select-none transition-all duration-500"
                    style={{ fontSize: '100px', color: cycle.color, opacity: isHovered ? 0.12 : 0.04 }}>
                    {cycle.num}
                  </div>
                  <div className="relative rounded-3xl p-7 overflow-hidden transition-all duration-500"
                    style={{ background: isHovered ? cycle.color : cycle.colorLight, transform: isHovered ? 'translateY(-14px) scale(1.02)' : 'translateY(0) scale(1)', boxShadow: isHovered ? `0 24px 48px -8px ${cycle.color}40` : 'none' }}>
                    <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-3xl transition-all duration-500"
                      style={{ background: `linear-gradient(90deg, ${cycle.color}, ${cycle.colorLight})`, opacity: isHovered ? 0 : 1 }} />
                    {isHovered && (
                      <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
                        <div className="absolute inset-0 opacity-20"
                          style={{ background: 'linear-gradient(135deg, transparent 30%, rgba(255,255,255,0.4) 50%, transparent 70%)', animation: 'shimmer-slide 1.5s ease-in-out infinite' }} />
                      </div>
                    )}
                    <p className="text-xs font-bold mb-4 tracking-wider transition-colors duration-300"
                      style={{ color: isHovered ? 'rgba(255,255,255,0.5)' : cycle.color }}>ETAPA {cycle.num}</p>
                    <div className="w-12 h-12 flex items-center justify-center rounded-2xl mb-5 transition-all duration-300"
                      style={{ background: isHovered ? 'rgba(255,255,255,0.2)' : `${cycle.color}20`, transform: isHovered ? 'rotate(-8deg) scale(1.1)' : 'rotate(0) scale(1)' }}>
                      <i className={`${cycle.icon} text-xl`} style={{ color: isHovered ? 'white' : cycle.color }} />
                    </div>
                    <div className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 transition-all duration-300"
                      style={{ background: isHovered ? 'rgba(255,255,255,0.2)' : 'white', color: isHovered ? 'white' : cycle.color }}>
                      {cycle.age}
                    </div>
                    <h3 className="font-playfair text-2xl font-bold mb-2 transition-colors duration-300"
                      style={{ color: isHovered ? 'white' : '#1a1a1a' }}>{cycle.title}</h3>
                    <p className="text-xs font-semibold mb-3 leading-snug transition-colors duration-300"
                      style={{ color: isHovered ? 'rgba(255,255,255,0.75)' : cycle.color }}>{cycle.tagline}</p>
                    <p className="text-sm leading-relaxed transition-colors duration-300"
                      style={{ color: isHovered ? 'rgba(255,255,255,0.85)' : '#6b7280' }}>{cycle.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Bottom signal ── */}
        <div className="mt-8 sm:mt-14 flex flex-col items-center gap-4 px-4">
          <div className="relative flex items-center gap-3 sm:gap-4 px-5 sm:px-8 py-4 rounded-full overflow-hidden text-center"
            style={{ border: '1px solid rgba(240,115,57,0.2)' }}>
            <div className="absolute inset-0 rounded-full opacity-[0.08]"
              style={{ background: 'linear-gradient(135deg, #FFF4EC, #FEF8E8)' }} />
            <i className="ri-loop-right-line text-[#F07339] text-lg animate-spin-slow relative z-10 flex-shrink-0" />
            <span className="text-xs sm:text-sm font-semibold text-gray-600 relative z-10">
              Aceiași profesori · aceeași comunitate · aceleași valori
            </span>
          </div>

          <div className="hidden sm:flex flex-col sm:flex-row items-center gap-3 text-center">
            <span className="text-sm text-gray-400">Vrei să afli mai multe despre fiecare ciclu?</span>
            <button onClick={onBookVisit}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F07339] rounded-full border border-[#F07339]/30 hover:bg-[#F07339] hover:text-white transition-all duration-200 cursor-pointer whitespace-nowrap"
              style={{ minHeight: '44px' }}>
              Programează o vizită
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-line text-xs" />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* SVG wave bottom into BeneficiiSection (dark) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,28 C240,56 480,0 720,28 C960,56 1200,8 1440,28 L1440,56 L0,56 Z" fill="#1C120A" />
        </svg>
      </div>
    </section>
  );
}
