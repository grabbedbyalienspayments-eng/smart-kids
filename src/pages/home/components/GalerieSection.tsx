import { useState } from 'react';
import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

const microDots = [
  { top: '8%', left: '3%', size: 14, color: '#F07339', delay: '0s', opacity: 0.45 },
  { top: '15%', right: '5%', size: 8, color: '#F7C948', delay: '0.8s', opacity: 0.5 },
  { top: '55%', left: '1.5%', size: 18, color: '#6BAF65', delay: '1.4s', opacity: 0.35 },
  { bottom: '20%', right: '3%', size: 10, color: '#F5A97F', delay: '2s', opacity: 0.5 },
  { bottom: '10%', left: '8%', size: 6, color: '#E8A83A', delay: '0.5s', opacity: 0.4 },
  { top: '40%', right: '2%', size: 12, color: '#F07339', delay: '1s', opacity: 0.3 },
];

const microRings = [
  { top: '25%', right: '8%', size: 40, color: '#F07339', delay: '0.3s' },
  { bottom: '35%', left: '4%', size: 30, color: '#F7C948', delay: '1.2s' },
];

// 6 images in a clean 3-column, 2-row grid — no col/row spans, no gaps
const images = [
  {
    src: '/images/gal1b.webp',
    alt: 'Activități creative',
    row: 'first',
  },
  {
    src: '/images/gal2b.webp',
    alt: 'Spații exterioare',
    row: 'first',
  },
  {
    src: '/images/gal3b.webp',
    alt: 'Laborator STEM',
    row: 'first',
  },
  {
    src: '/images/gal4b.webp',
    alt: 'Colț lectură',
    row: 'second',
  },
  {
    src: '/images/gal5b.webp',
    alt: 'Evenimente',
    row: 'second',
  },
  {
    src: '/images/gal6b.webp',
    alt: 'Sport',
    row: 'second',
  },
];

export default function GalerieSection() {
  const header = useScrollAnimation(0.08);
  const grid = useScrollAnimation(0.05);
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="galerie" className="relative pt-5 pb-8 sm:py-28 bg-[#FDF8F3] overflow-hidden">
      {/* ── Floating micro dots ── */}
      {microDots.map((dot, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none animate-float-medium"
          style={{
            width: dot.size, height: dot.size,
            background: dot.color,
            top: dot.top, bottom: dot.bottom,
            left: dot.left, right: dot.right,
            animationDelay: dot.delay,
            opacity: dot.opacity,
          }}
        />
      ))}

      {/* ── Floating micro rings ── */}
      {microRings.map((ring, i) => (
        <div
          key={i}
          className="absolute rounded-full pointer-events-none animate-float-slow"
          style={{
            width: ring.size, height: ring.size,
            border: `2px solid ${ring.color}`,
            top: ring.top, bottom: ring.bottom,
            left: ring.left, right: ring.right,
            animationDelay: ring.delay,
            opacity: 0.35,
          }}
        />
      ))}

      {/* Ambient glow */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(247,201,72,0.12) 0%, transparent 70%)', transform: 'rotate(-15deg)' }} />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Header */}
        <div
          ref={header.ref}
          className="text-center mb-12 sm:mb-16"
          style={{ opacity: header.visible ? 1 : 0, transform: header.visible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          <div className="flex items-center justify-center gap-4 mb-5">
            <div className="h-px flex-1 max-w-[80px] sm:max-w-[120px]"
              style={{ background: 'linear-gradient(90deg, transparent, #F07339)' }} />
            <span className="text-[#F07339] text-xs font-bold uppercase tracking-[0.2em]">Viața la SMART KIDS</span>
            <div className="h-px flex-1 max-w-[80px] sm:max-w-[120px]"
              style={{ background: 'linear-gradient(90deg, #F07339, transparent)' }} />
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight overflow-visible pb-1">
            Atmosfera reală<br />
            <span style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              din comunitatea noastră
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Activitate zilnică, comunitate, spații și momente reale din viața SMART KIDS.
          </p>
        </div>

        {/* ── Clean 3-column grid — 2 rows, no row/col spans, no gaps ── */}
        <div
          ref={grid.ref}
          className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4"
        >
          {images.map((img, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-2xl sm:rounded-3xl group cursor-pointer"
              style={{
                height: img.row === 'first' ? '300px' : '240px',
                opacity: grid.visible ? 1 : 0,
                transform: grid.visible ? 'translateY(0)' : 'translateY(50px)',
                transition: `opacity 0.85s cubic-bezier(0.22,1,0.36,1) ${idx * 85}ms, transform 0.85s cubic-bezier(0.22,1,0.36,1) ${idx * 85}ms`,
              }}
              onClick={() => setLightbox(img.src)}
              onMouseEnter={() => setHovered(idx)}
              onMouseLeave={() => setHovered(null)}
            >
              {/* Image */}
              <img
                src={img.src} alt={img.alt}
                className="w-full h-full object-cover object-top transition-transform duration-700"
                style={{ transform: hovered === idx ? 'scale(1.08)' : 'scale(1)' }}
                loading="lazy"
              />

              {/* Hover warm overlay */}
              <div
                className="absolute inset-0 transition-all duration-400"
                style={{
                  background: hovered === idx
                    ? 'linear-gradient(135deg, rgba(240,115,57,0.50), rgba(247,201,72,0.30))'
                    : 'transparent',
                }}
              />

              {/* Always visible bottom gradient for legibility */}
              <div className="absolute bottom-0 left-0 right-0 h-16"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.45), transparent)' }} />

              {/* Zoom icon */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="w-11 h-11 flex items-center justify-center bg-white/90 rounded-full transition-all duration-350"
                  style={{
                    opacity: hovered === idx ? 1 : 0,
                    transform: hovered === idx ? 'scale(1)' : 'scale(0.65)',
                  }}
                >
                  <i className="ri-zoom-in-line text-gray-700 text-base" />
                </div>
              </div>

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4">
                <p
                  className="text-white text-xs sm:text-sm font-semibold transition-all duration-300"
                  style={{
                    opacity: hovered === idx ? 1 : 0.7,
                    transform: hovered === idx ? 'translateY(0)' : 'translateY(4px)',
                  }}
                >
                  {img.alt}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center p-8 cursor-pointer"
          style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(10px)' }}
          onClick={() => setLightbox(null)}
        >
          <div className="relative max-w-5xl" onClick={e => e.stopPropagation()}>
            <img src={lightbox} alt="" className="max-w-full max-h-[82vh] object-contain rounded-2xl" />
            <button onClick={() => setLightbox(null)}
              className="absolute -top-4 -right-4 w-10 h-10 flex items-center justify-center bg-white rounded-full cursor-pointer hover:bg-gray-100 transition-colors">
              <i className="ri-close-line text-gray-700 text-lg" />
            </button>
          </div>
        </div>
      )}

      {/* SVG wave bottom into ProgramTaxe (white) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,32 C180,0 540,56 720,24 C900,0 1260,48 1440,24 L1440,56 L0,56 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
