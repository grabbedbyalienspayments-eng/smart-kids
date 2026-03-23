import { useState, useCallback } from 'react';
import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

interface BeneficiiSectionProps {
  onBookVisit: () => void;
}

const benefits = [
  { icon: 'ri-time-line', title: 'Program extins', desc: 'Orele 8:00–18:00 fără grija logisticii zilnice', accent: '#F07339' },
  { icon: 'ri-file-list-3-line', title: 'Curriculum național', desc: 'Programa MEC respectată complet, fără compromisuri', accent: '#6BAF65' },
  { icon: 'ri-palette-line', title: 'Activități extracurriculare', desc: 'Sport, artă și muzică integrate în programul zilnic', accent: '#E8A83A' },
  { icon: 'ri-shield-check-line', title: 'Spații sigure', desc: 'Clădiri securizate și organizate pentru nevoile copilului', accent: '#C47D3A' },
  { icon: 'ri-team-line', title: 'Echipă implicată', desc: 'Profesori cu vocație reală și implicare constantă', accent: '#F07339' },
  { icon: 'ri-restaurant-line', title: 'Masă zilnică', desc: 'Meniu echilibrat pregătit zilnic, în incinta școlii', accent: '#6BAF65' },
  { icon: 'ri-bus-line', title: 'Transport la cerere', desc: 'Microbuz disponibil pe rute stabilite în București', accent: '#E8A83A' },
  { icon: 'ri-route-line', title: 'Continuitate educațională', desc: 'Un singur mediu de la 3 la 18 ani, fără adaptări bruște', accent: '#C47D3A' },
];

const testimonials = [
  {
    quote: 'Cea mai bună decizie pe care am luat-o ca părinți. Profesorii sunt implicați real și comunicarea cu noi este excelentă — nu doar la ședințe.',
    name: 'Ana M.', role: 'Mama unui elev de clasa a V-a', initials: 'AM', color: '#F07339',
  },
  {
    quote: 'Copilul nostru a crescut enorm în doar doi ani. Mediul cald, structurat și prietenos a făcut o diferență pe care o simțim zilnic acasă.',
    name: 'Dan & Roxana P.', role: 'Părinți, grădiniță SMART KIDS', initials: 'DP', color: '#6BAF65',
  },
  {
    quote: 'Am ales SMART KIDS exact pentru că oferă continuitate. Nu mai schimbăm mediul la fiecare ciclu — copilul se simte acasă, nu adaptat constant.',
    name: 'Ioana T.', role: 'Mama a doi elevi', initials: 'IT', color: '#E8A83A',
  },
  {
    quote: 'Echipa de la liceu este remarcabilă. Fiul meu s-a pregătit serios pentru bacalaureat și a absolvit cu rezultate de care suntem mândri.',
    name: 'George M.', role: 'Tată, clasa a XII-a', initials: 'GM', color: '#C47D3A',
  },
  {
    quote: 'Comunicarea cu diriginta este constantă și firească. Știm tot ce se întâmplă, fără să fim invadați. Exact cât trebuie.',
    name: 'Mihaela D.', role: 'Mama unui elev de clasa a VIII-a', initials: 'MD', color: '#F07339',
  },
];

export default function BeneficiiSection({ onBookVisit }: BeneficiiSectionProps) {
  const title = useScrollAnimation(0.1);
  const grid = useScrollAnimation(0.08);
  const [hovered, setHovered] = useState<number | null>(null);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const prev = useCallback(() => setTestimonialIdx(i => (i - 1 + testimonials.length) % testimonials.length), []);
  const next = useCallback(() => setTestimonialIdx(i => (i + 1) % testimonials.length), []);
  const t = testimonials[testimonialIdx];

  return (
    <section className="relative pt-5 pb-16 sm:py-36 overflow-hidden"
      style={{ background: 'linear-gradient(150deg, #1C120A 0%, #2D1C12 40%, #1E1309 80%, #1C120A 100%)' }}>

      {/* ── Giant decorative background "8" — hidden on mobile ── */}
      <div
        className="hidden lg:block absolute right-[5%] top-1/2 -translate-y-1/2 font-playfair font-bold leading-none pointer-events-none select-none"
        style={{ fontSize: '480px', color: '#F07339', opacity: 0.025 }}
      >
        8
      </div>

      {/* Ambient glow blobs */}
      <div className="absolute top-1/4 left-1/3 w-[600px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(240,115,57,0.10) 0%, transparent 70%)', animation: 'float-slow 10s ease-in-out infinite' }} />
      <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[300px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(247,201,72,0.08) 0%, transparent 70%)', animation: 'float-medium 7s ease-in-out infinite 2s' }} />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
        <div className="flex flex-col xl:flex-row gap-10 xl:gap-16 items-start">

          {/* LEFT editorial block */}
          <div
            ref={title.ref}
            className="xl:w-[360px] xl:flex-shrink-0"
            style={{ opacity: title.visible ? 1 : 0, transform: title.visible ? 'translateX(0)' : 'translateX(-60px)', transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-1 rounded-full" style={{ background: 'linear-gradient(90deg, #F07339, #F7C948)' }} />
              <span className="text-[#F07339] text-xs font-bold uppercase tracking-[0.2em]">De ce SMART KIDS</span>
            </div>
            <h2 className="font-playfair text-4xl lg:text-6xl font-bold leading-tight mb-5 sm:mb-8">
              <span className="text-white">De ce părinții aleg</span><br />
              <span style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                SMART KIDS
              </span>
            </h2>

            <div className="w-full h-px mb-8" style={{ background: 'linear-gradient(90deg, rgba(240,115,57,0.5), transparent)' }} />

            <p className="text-white/35 text-sm leading-relaxed mb-6">
              Organizarea clară și comunicarea constantă îi ajută pe părinți să ia decizia cu încredere.
            </p>

            {/* ── TESTIMONIALS SLIDER ── */}
            <div className="rounded-2xl overflow-hidden" style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              {/* Slide content */}
              <div className="p-5">
                <div className="text-5xl font-playfair leading-none mb-2" style={{ color: `${t.color}60` }}>&ldquo;</div>
                <p
                  key={testimonialIdx}
                  className="text-white/60 text-sm leading-relaxed italic mb-4"
                  style={{ animation: 'fade-in-up 0.4s ease' }}
                >
                  {t.quote}
                </p>
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                    style={{ background: `linear-gradient(135deg, ${t.color}, #F7C948)` }}>{t.initials}</div>
                  <div>
                    <p className="text-white/65 text-xs font-semibold">{t.name}</p>
                    <p className="text-white/30 text-xs">{t.role}</p>
                  </div>
                </div>
              </div>

              {/* Slider controls */}
              <div className="flex items-center justify-between px-4 py-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                {/* Dots */}
                <div className="flex items-center gap-1.5">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setTestimonialIdx(i)}
                      className="rounded-full transition-all duration-300 cursor-pointer"
                      style={{
                        width: i === testimonialIdx ? '20px' : '6px',
                        height: '6px',
                        background: i === testimonialIdx ? t.color : 'rgba(255,255,255,0.2)',
                      }}
                      aria-label={`Testimonial ${i + 1}`}
                    />
                  ))}
                </div>
                {/* Arrows */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={prev}
                    className="w-7 h-7 flex items-center justify-center rounded-full cursor-pointer transition-all duration-200"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.13)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
                  >
                    <i className="ri-arrow-left-s-line text-white/60 text-sm" />
                  </button>
                  <button
                    onClick={next}
                    className="w-7 h-7 flex items-center justify-center rounded-full cursor-pointer transition-all duration-200"
                    style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.10)' }}
                    onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.13)')}
                    onMouseLeave={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.07)')}
                  >
                    <i className="ri-arrow-right-s-line text-white/60 text-sm" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT — benefit grid */}
          <div
            ref={grid.ref}
            className="flex-1 grid grid-cols-2 gap-3"
          >
            {benefits.map((b, idx) => {
              const isHov = hovered === idx;
              return (
                <div
                  key={b.title}
                  className="relative rounded-2xl overflow-hidden transition-all duration-400 cursor-default"
                  style={{
                    background: isHov
                      ? `linear-gradient(135deg, ${b.accent}25, ${b.accent}10)`
                      : 'rgba(255,255,255,0.04)',
                    border: isHov ? `1px solid ${b.accent}50` : '1px solid rgba(255,255,255,0.06)',
                    transform: grid.visible
                      ? isHov ? 'translateY(-6px)' : 'translateY(0)'
                      : 'translateY(40px)',
                    opacity: grid.visible ? 1 : 0,
                    transitionDelay: grid.visible ? `${idx * 70}ms` : '0ms',
                    boxShadow: isHov ? `0 12px 32px -6px ${b.accent}30` : 'none',
                  }}
                  onMouseEnter={() => setHovered(idx)}
                  onMouseLeave={() => setHovered(null)}
                >
                  {/* Top gradient accent bar */}
                  <div
                    className="absolute top-0 left-0 right-0 h-[2px] transition-all duration-400"
                    style={{
                      background: `linear-gradient(90deg, ${b.accent}, transparent)`,
                      opacity: isHov ? 1 : 0.3,
                    }}
                  />

                  {/* Shimmer on hover */}
                  {isHov && (
                    <div className="absolute inset-0 pointer-events-none overflow-hidden">
                      <div className="absolute inset-0 opacity-10"
                        style={{ background: 'linear-gradient(135deg, transparent 20%, rgba(255,255,255,0.6) 50%, transparent 80%)', animation: 'shimmer-slide 1.8s ease-in-out infinite' }} />
                    </div>
                  )}

                  <div className="p-4 sm:p-5">
                    {/* Benefit number */}
                    <div className="absolute top-3 right-3 font-bold text-xs transition-all duration-300"
                      style={{ color: b.accent, opacity: isHov ? 0.5 : 0.18 }}>
                      {String(idx + 1).padStart(2, '0')}
                    </div>

                    {/* Icon */}
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl mb-3 transition-all duration-300"
                      style={{
                        background: isHov ? `linear-gradient(135deg, ${b.accent}, ${b.accent}80)` : `${b.accent}20`,
                        transform: isHov ? 'scale(1.1) rotate(-5deg)' : 'scale(1)',
                      }}>
                      <i className={`${b.icon} text-sm`} style={{ color: isHov ? 'white' : b.accent }} />
                    </div>

                    <p className="font-bold text-sm mb-1 transition-colors duration-300 leading-tight"
                      style={{ color: isHov ? 'white' : 'rgba(255,255,255,0.9)' }}>
                      {b.title}
                    </p>
                    <p className="text-xs leading-relaxed transition-colors duration-300"
                      style={{ color: isHov ? 'rgba(255,255,255,0.72)' : 'rgba(255,255,255,0.32)' }}>
                      {b.desc}
                    </p>
                  </div>
                </div>
              );
            })}

            {/* Full-width CTA */}
            <div className="col-span-2 mt-1 hidden sm:flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-4 rounded-2xl"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="text-white/45 text-sm text-center sm:text-left">
                Gata să faci un prim pas pentru copilul tău?
              </p>
              <button
                onClick={onBookVisit}
                className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-bold text-white rounded-full cursor-pointer whitespace-nowrap transition-all duration-200 hover:scale-105 flex-shrink-0"
                style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)', minHeight: '44px' }}
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-calendar-2-line text-xs" />
                </span>
                Programează o vizită
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SVG wave bottom into Facilitati (white) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,28 C360,0 720,56 1080,20 C1260,8 1380,40 1440,28 L1440,56 L0,56 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
