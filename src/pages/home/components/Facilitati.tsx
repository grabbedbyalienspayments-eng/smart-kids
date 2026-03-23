import { useState } from 'react';
import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

const mainFeatures = [
  { icon: 'ri-building-2-line', text: 'Clase luminoase, organizate și adaptate fiecărei etape de vârstă — de la grădiniță până la liceu' },
  { icon: 'ri-flask-line', text: 'Laboratoare educaționale pentru activități practice, experimente și proiecte STEM' },
  { icon: 'ri-run-line', text: 'Sală de sport dedicată mișcării zilnice și educației fizice' },
  { icon: 'ri-sun-line', text: 'Spații de joacă interioare și exterioare, sigure și supravegheate' },
  { icon: 'ri-heart-line', text: 'Mediu gândit în jurul nevoilor emoționale și cognitive ale copilului, nu doar ale programei' },
  { icon: 'ri-map-pin-2-line', text: 'Două sedii situate în zone liniștite și accesibile din București' },
];

const facilityCards = [
  {
    icon: 'ri-flask-line',
    title: 'Laboratoare',
    stat: '2 laboratoare',
    desc: 'Dotate pentru activități practice și experiment STEM',
    color: '#F07339',
    img: '/images/fac2.webp',
  },
  {
    icon: 'ri-run-line',
    title: 'Sală de sport',
    stat: '400 m²',
    desc: 'Sală modernă pentru mișcare zilnică și educație fizică',
    color: '#6BAF65',
    img: '/images/fac3.webp',
  },
  {
    icon: 'ri-sun-line',
    title: 'Spații de joacă',
    stat: 'Interior + exterior',
    desc: 'Zone amenajate pentru joacă și recreație în siguranță',
    color: '#E8A83A',
    img: '/images/fac4.webp',
  },
];

export default function Facilitati() {
  const header = useScrollAnimation(0.12);
  const cards = useScrollAnimation(0.1);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  return (
    <section id="facilitati" className="relative pt-5 pb-12 sm:py-28 bg-white overflow-hidden">
      {/* Top: wave handled by BeneficiiSection */}

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
        {/* ── Main editorial split ── */}
        <div
          ref={header.ref}
          className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-stretch mb-16"
          style={{ opacity: header.visible ? 1 : 0, transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          {/* Image — editorial masking */}
          <div className="lg:col-span-6 relative overflow-hidden rounded-3xl"
            style={{
              opacity: header.visible ? 1 : 0,
              transform: header.visible ? 'translateX(0)' : 'translateX(-60px)',
              transition: 'all 1.1s cubic-bezier(0.22, 1, 0.36, 1)',
            }}>
            <div className="h-[320px] sm:h-[420px] lg:h-[560px]">
              <img
                src="/images/fac1.webp"
                alt="Facilități SMART KIDS"
                className="w-full h-full object-cover object-center"
                loading="lazy"
              />
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(135deg, rgba(240,115,57,0.06) 0%, transparent 60%)' }} />
            </div>

            {/* Floating stat badge */}
            <div className="absolute bottom-4 sm:bottom-6 right-4 sm:right-6 rounded-2xl px-4 sm:px-5 py-3 sm:py-4"
              style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(12px)', border: '1px solid rgba(240,115,57,0.12)' }}>
              <div className="flex items-center gap-3 mb-1">
                <div className="w-7 h-7 flex items-center justify-center rounded-lg"
                  style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)' }}>
                  <i className="ri-shield-check-line text-white text-xs" />
                </div>
                <span className="font-bold text-gray-800 text-sm">Mediu sigur</span>
              </div>
              <p className="text-gray-400 text-xs pl-10">Supravegheat · Organizat · Adaptat</p>
            </div>
          </div>

          {/* Content */}
          <div
            className="lg:col-span-6 flex flex-col justify-center pl-0 lg:pl-14 py-8"
            style={{
              opacity: header.visible ? 1 : 0,
              transform: header.visible ? 'translateX(0)' : 'translateX(60px)',
              transition: 'all 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s',
            }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-8 h-1 rounded-full" style={{ background: 'linear-gradient(90deg, #F07339, #F7C948)' }} />
              <span className="text-[#F07339] text-xs font-bold uppercase tracking-[0.2em]">Facilități &amp; Mediu</span>
            </div>
            <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-5">
              Un mediu sigur<br />
              <span style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                și organizat
              </span>
            </h2>
            <p className="text-gray-500 text-base leading-relaxed mb-3">
              Știm că înainte de orice altceva, părinții vor să știe că locul în care îți lași copilul
              este sigur, curat, supravegheat și adaptat vârstei lui.
            </p>
            <p className="text-gray-500 text-base leading-relaxed mb-7">
              SMART KIDS funcționează în sedii dedicate exclusiv educației — clădiri organizate,
              luminoase, cu spații separate pe cicluri de vârstă. Fiecare detaliu al mediului fizic
              este gândit să sprijine concentrarea, jocul și siguranța.
            </p>
            <div className="flex flex-col gap-3 mb-7">
              {mainFeatures.map((f, i) => (
                <div key={f.text} className="flex items-start gap-3 group"
                  style={{ opacity: header.visible ? 1 : 0, transform: header.visible ? 'translateX(0)' : 'translateX(20px)', transition: `all 0.7s cubic-bezier(0.22,1,0.36,1) ${0.3 + i * 0.08}s` }}>
                  <div className="w-7 h-7 flex items-center justify-center rounded-lg flex-shrink-0 mt-0.5 transition-transform duration-200 group-hover:scale-110"
                    style={{ background: 'rgba(240,115,57,0.1)' }}>
                    <i className={`${f.icon} text-[#F07339] text-xs`} />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed pt-1">{f.text}</p>
                </div>
              ))}
            </div>
            <p className="text-sm font-semibold italic"
              style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              Mediul educațional este gândit pentru confortul copiilor și liniștea părinților.
            </p>
          </div>
        </div>

        {/* ── Facility cards — ZOOM LIFT ── */}
        <div
          ref={cards.ref}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5"
          style={{ opacity: cards.visible ? 1 : 0, transform: cards.visible ? 'translateY(0)' : 'translateY(50px)', transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          {facilityCards.map((card, idx) => (
            <div
              key={card.title}
              className="relative overflow-hidden rounded-3xl group cursor-default"
              style={{
                height: '240px',
                transitionDelay: `${idx * 100}ms`,
                transform: hoveredCard === idx ? 'translateY(-10px) scale(1.02)' : 'translateY(0) scale(1)',
                transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              onMouseEnter={() => setHoveredCard(idx)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Image with zoom */}
              <img
                src={card.img}
                alt={card.title}
                className="w-full h-full object-cover transition-transform duration-700"
                style={{ transform: hoveredCard === idx ? 'scale(1.12)' : 'scale(1)' }}
                loading="lazy"
              />

              {/* Permanent gradient overlay */}
              <div className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)' }} />

              {/* Colored top accent line */}
              <div className="absolute top-0 left-0 right-0 h-1 transition-all duration-300"
                style={{
                  background: `linear-gradient(90deg, ${card.color}, transparent)`,
                  opacity: hoveredCard === idx ? 1 : 0.6,
                }} />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 flex items-center justify-center rounded-xl transition-all duration-300"
                    style={{ background: hoveredCard === idx ? card.color : 'rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)' }}>
                    <i className={`${card.icon} text-white text-sm`} />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{card.title}</p>
                    <p className="text-white/60 text-xs">{card.stat}</p>
                  </div>
                </div>
                {/* Description — slides in on hover */}
                <p className="text-white/80 text-xs leading-relaxed transition-all duration-400 overflow-hidden"
                  style={{ maxHeight: hoveredCard === idx ? '40px' : '0', opacity: hoveredCard === idx ? 1 : 0 }}>
                  {card.desc}
                </p>
              </div>

              {/* Glow ring on hover */}
              {hoveredCard === idx && (
                <div className="absolute inset-0 rounded-3xl pointer-events-none"
                  style={{ border: `2px solid ${card.color}60` }} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SVG wave bottom into Echipa (dark) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,16 C240,56 480,0 720,32 C960,56 1200,8 1440,24 L1440,56 L0,56 Z" fill="#1C120A" />
        </svg>
      </div>
    </section>
  );
}
