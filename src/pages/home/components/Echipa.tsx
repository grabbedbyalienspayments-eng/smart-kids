import { useState, useCallback } from 'react';
import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

interface EchipaProps {
  onBookVisit: () => void;
}

const teamMembers = [
  {
    initials: 'MP', name: 'Maria Popescu', role: 'Director general', years: '12 ani',
    color: '#F07339',
    quote: 'Fiecare copil are un potențial unic. Misiunea noastră este să îl descoperim împreună.',
    img: '/images/tm1b.webp',
  },
  {
    initials: 'AI', name: 'Alexandru Ionescu', role: 'Coordonator primar', years: '9 ani',
    color: '#6BAF65',
    quote: 'Educația primară pune bazele. Eu mă asigur că fundația este solidă și plăcută.',
    img: '/images/tm2b.webp',
  },
  {
    initials: 'EV', name: 'Elena Vasilescu', role: 'Educator grădiniță', years: '15 ani',
    color: '#E8A83A',
    quote: 'La grădiniță, copilul învață că lumea este sigură, frumoasă și plină de descoperiri.',
    img: '/images/tm3b.webp',
  },
  {
    initials: 'CM', name: 'Cristian Marin', role: 'Coordonator liceu', years: '11 ani',
    color: '#C47D3A',
    quote: 'Liceul pregătește nu doar pentru bacalaureat, ci pentru viață și alegeri înțelepte.',
    img: '/images/tm4b.webp',
  },
  {
    initials: 'RD', name: 'Raluca Dumitrescu', role: 'Prof. matematică', years: '8 ani',
    color: '#F07339',
    quote: 'Matematica nu este grea. Este un limbaj pe care îl înveți cu răbdare și curiozitate.',
    img: '/images/tm5b.webp',
  },
];

const VISIBLE_DESKTOP = 4;

export default function Echipa({ onBookVisit: _onBookVisit }: EchipaProps) {
  const { ref, visible } = useScrollAnimation(0.1);
  const [hovered, setHovered] = useState<number | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);

  // On desktop show 4 at a time, on mobile show 1
  const prev = useCallback(() => setCurrentIdx(i => Math.max(0, i - 1)), []);
  const next = useCallback(() => setCurrentIdx(i => Math.min(teamMembers.length - 1, i + 1)), []);
  const prevDesktop = useCallback(() => setCurrentIdx(i => Math.max(0, i - 1)), []);
  const nextDesktop = useCallback(() => setCurrentIdx(i => Math.min(teamMembers.length - VISIBLE_DESKTOP, i + 1)), []);

  const canPrevDesktop = currentIdx > 0;
  const canNextDesktop = currentIdx < teamMembers.length - VISIBLE_DESKTOP;
  const canPrevMobile = currentIdx > 0;
  const canNextMobile = currentIdx < teamMembers.length - 1;

  return (
    <section id="echipa" className="relative pt-5 pb-16 sm:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(160deg, #1C120A 0%, #261810 60%, #1C120A 100%)' }}>

      {/* Ambient blobs */}
      <div className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,115,57,0.08) 0%, transparent 70%)', transform: 'translate(35%, -35%)' }} />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(247,201,72,0.07) 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Header */}
        <div
          ref={ref}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 sm:gap-8 mb-8 sm:mb-14"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 0.9s cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          <div className="lg:max-w-xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-1 rounded-full" style={{ background: 'linear-gradient(90deg, #F07339, #F7C948)' }} />
              <span className="text-[#F07339] text-xs font-bold uppercase tracking-[0.2em]">Echipa noastră</span>
            </div>
            <h2 className="font-playfair text-4xl lg:text-6xl font-bold leading-tight">
              <span className="text-white">O echipă implicată</span><br />
              <span style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                în educația fiecărui copil
              </span>
            </h2>
          </div>
          <div className="flex flex-col gap-5">
            <p className="text-white/65 text-base leading-relaxed max-w-xs">
              La SMART KIDS, profesorii nu predau și pleacă. Ei cunosc evoluția fiecărui 
              copil, comunică activ cu familia și rămân alături pe parcursul întregului an.
            </p>
            <div className="flex flex-col gap-3">
              {[
                { icon: 'ri-parent-line', text: 'Comunicare constantă cu părinții, nu doar la ședințe' },
                { icon: 'ri-line-chart-line', text: 'Atenție individuală la evoluția fiecărui copil' },
                { icon: 'ri-handshake-line', text: 'Relație stabilă instituție–familie pe termen lung' },
              ].map((item) => (
                <div key={item.text} className="flex items-start gap-3">
                  <div className="w-7 h-7 flex items-center justify-center rounded-lg flex-shrink-0 mt-0.5"
                    style={{ background: 'rgba(240,115,57,0.2)' }}>
                    <i className={`${item.icon} text-xs`} style={{ color: '#F07339' }} />
                  </div>
                  <span className="text-white/60 text-sm leading-relaxed">{item.text}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-8 sm:gap-10 mt-1">
              {[{ v: '40+', l: 'cadre didactice' }, { v: '98%', l: 'satisfacție' }, { v: '100%', l: 'formare continuă' }].map(s => (
                <div key={s.l}>
                  <p className="font-playfair text-4xl sm:text-5xl font-bold"
                    style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    {s.v}
                  </p>
                  <p className="text-white/50 text-sm mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── DESKTOP SLIDER ── */}
        <div className="hidden lg:block relative">
          {/* Cards container with overflow hidden */}
          <div className="overflow-hidden">
            <div
              className="flex gap-5 transition-transform duration-500 ease-out"
              style={{ transform: `translateX(calc(-${currentIdx} * (240px + 20px)))` }}
            >
              {teamMembers.map((member, idx) => (
                <div
                  key={member.name}
                  className="flex-shrink-0 w-60 rounded-3xl overflow-hidden group cursor-default"
                  style={{
                    opacity: visible ? 1 : 0,
                    transform: visible ? 'translateY(0)' : 'translateY(60px)',
                    transition: `all 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 100}ms`,
                  }}
                  onMouseEnter={() => setHovered(idx)}
                  onMouseLeave={() => setHovered(null)}
                >
                  <div className="relative overflow-hidden" style={{ height: '300px' }}>
                    <img src={member.img} alt={member.name}
                      className="w-full h-full object-cover object-top transition-transform duration-700"
                      style={{ transform: hovered === idx ? 'scale(1.08)' : 'scale(1)' }}
                      loading="lazy" />
                    <div className="absolute inset-0"
                      style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 50%)' }} />
                    <div
                      className="absolute inset-0 flex flex-col justify-end p-5 transition-all duration-500"
                      style={{
                        background: hovered === idx
                          ? 'linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.7) 55%, rgba(0,0,0,0.1) 100%)'
                          : 'linear-gradient(to top, rgba(0,0,0,0.0) 0%, transparent 100%)',
                        opacity: hovered === idx ? 1 : 0,
                        transform: hovered === idx ? 'translateY(0)' : 'translateY(10px)',
                      }}
                    >
                      <i className="ri-double-quotes-l text-xl mb-2" style={{ color: member.color }} />
                      <p className="text-white text-xs leading-relaxed italic mb-3">&ldquo;{member.quote}&rdquo;</p>
                      <div className="h-px w-8 rounded-full" style={{ background: member.color }} />
                    </div>
                    <div className="absolute inset-0 rounded-t-3xl pointer-events-none transition-opacity duration-400"
                      style={{ border: `2px solid ${member.color}`, opacity: hovered === idx ? 0.6 : 0 }} />
                  </div>
                  <div className="p-5 transition-all duration-300"
                    style={{
                      background: hovered === idx ? `${member.color}18` : 'rgba(255,255,255,0.04)',
                      border: hovered === idx ? `1px solid ${member.color}30` : '1px solid rgba(255,255,255,0.06)',
                      borderTop: 'none',
                    }}>
                    <div className="h-0.5 w-6 rounded-full mb-3 transition-all duration-300"
                      style={{ background: `linear-gradient(90deg, ${member.color}, transparent)`, width: hovered === idx ? '40px' : '24px' }} />
                    <p className="font-semibold text-white text-sm mb-0.5">{member.name}</p>
                    <p className="text-white/40 text-xs mb-2">{member.role}</p>
                    <div className="flex items-center gap-1.5">
                      <i className="ri-award-line text-xs" style={{ color: member.color }} />
                      <span className="text-white/25 text-xs">{member.years} experiență</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Desktop nav */}
          <div className="flex items-center justify-between mt-8">
            {/* Dots */}
            <div className="flex items-center gap-2">
              {teamMembers.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(Math.min(i, teamMembers.length - VISIBLE_DESKTOP))}
                  className="rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: i === currentIdx ? '24px' : '8px',
                    height: '8px',
                    background: i === currentIdx
                      ? 'linear-gradient(90deg, #F07339, #F7C948)'
                      : 'rgba(255,255,255,0.2)',
                  }}
                  aria-label={`Mergi la ${teamMembers[i].name}`}
                />
              ))}
            </div>
            {/* Arrows */}
            <div className="flex items-center gap-3">
              <button
                onClick={prevDesktop}
                disabled={!canPrevDesktop}
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
              >
                <i className="ri-arrow-left-line text-white text-sm" />
              </button>
              <button
                onClick={nextDesktop}
                disabled={!canNextDesktop}
                className="w-10 h-10 flex items-center justify-center rounded-full transition-all duration-200 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
              >
                <i className="ri-arrow-right-line text-white text-sm" />
              </button>
            </div>
          </div>
        </div>

        {/* ── MOBILE SLIDER ── */}
        <div className="lg:hidden">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(calc(-${currentIdx} * 100%))` }}
            >
              {teamMembers.map((member, idx) => (
                <div key={member.name} className="flex-shrink-0 w-full px-4">
                  <div className="rounded-3xl overflow-hidden mx-auto" style={{ maxWidth: '320px' }}>
                    <div className="relative overflow-hidden" style={{ height: '280px' }}>
                      <img src={member.img} alt={member.name}
                        className="w-full h-full object-cover object-top"
                        loading={idx === 0 ? 'eager' : 'lazy'} />
                      <div className="absolute inset-0"
                        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 55%)' }} />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <i className="ri-double-quotes-l text-lg mb-2 block" style={{ color: member.color }} />
                        <p className="text-white text-xs leading-relaxed italic mb-3">&ldquo;{member.quote}&rdquo;</p>
                        <div className="h-px w-8 rounded-full" style={{ background: member.color }} />
                      </div>
                    </div>
                    <div className="p-5"
                      style={{ background: `${member.color}18`, border: `1px solid ${member.color}30`, borderTop: 'none' }}>
                      <p className="font-semibold text-white text-sm mb-0.5">{member.name}</p>
                      <p className="text-white/50 text-xs mb-2">{member.role}</p>
                      <div className="flex items-center gap-1.5">
                        <i className="ri-award-line text-xs" style={{ color: member.color }} />
                        <span className="text-white/35 text-xs">{member.years} experiență</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile nav */}
          <div className="flex items-center justify-between mt-6 px-4">
            <div className="flex items-center gap-2">
              {teamMembers.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIdx(i)}
                  className="rounded-full transition-all duration-300 cursor-pointer"
                  style={{
                    width: i === currentIdx ? '20px' : '6px',
                    height: '6px',
                    background: i === currentIdx
                      ? 'linear-gradient(90deg, #F07339, #F7C948)'
                      : 'rgba(255,255,255,0.2)',
                  }}
                  aria-label={`Mergi la ${teamMembers[i].name}`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={prev}
                disabled={!canPrevMobile}
                className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
              >
                <i className="ri-arrow-left-line text-white text-sm" />
              </button>
              <button
                onClick={next}
                disabled={!canNextMobile}
                className="w-9 h-9 flex items-center justify-center rounded-full cursor-pointer transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
                style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)' }}
              >
                <i className="ri-arrow-right-line text-white text-sm" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom separator into GalerieSection — SVG wave */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,28 C360,0 720,56 1080,28 C1260,12 1380,40 1440,28 L1440,56 L0,56 Z" fill="#FDF8F3" />
        </svg>
      </div>
    </section>
  );
}
