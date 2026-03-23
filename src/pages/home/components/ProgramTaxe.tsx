import { useState } from 'react';
import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

const cycles = [
  { icon: 'ri-seedling-line', label: 'Grădiniță', age: '3 – 6 ani', color: '#F07339', popular: false },
  { icon: 'ri-book-open-line', label: 'Școală primară', age: '6 – 10 ani', color: '#6BAF65', popular: false },
  { icon: 'ri-flask-line', label: 'Gimnaziu', age: '11 – 14 ani', color: '#E8A83A', popular: false },
  { icon: 'ri-graduation-cap-line', label: 'Liceu teoretic', age: '15 – 18 ani', color: '#C47D3A', popular: false },
];

interface ProgramTaxeProps {
  onBookVisit: () => void;
}

export default function ProgramTaxe({ onBookVisit }: ProgramTaxeProps) {
  const { ref, visible } = useScrollAnimation(0.12);
  const [hoveredProg, setHoveredProg] = useState<number | null>(null);

  const programs = [
    {
      icon: 'ri-sun-line', title: 'Program scurt', time: '8:00 – 14:00',
      desc: 'Include masa de prânz. Potrivit pentru familiile cu activități proprii sau extracurriculare planificate după-amiaza.',
      featured: false, color: '#E8A83A',
    },
    {
      icon: 'ri-moon-line', title: 'Program lung', time: '8:00 – 18:00',
      desc: 'Include masă, activități extracurriculare, sprijin pentru teme și supraveghere completă. Cea mai aleasă opțiune.',
      featured: true, color: '#F07339',
    },
  ];

  return (
    <section id="program" className="relative pt-5 pb-16 sm:py-28 bg-white overflow-hidden">
      {/* Decorative ambient */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(247,201,72,0.08) 0%, transparent 70%)', transform: 'translate(-30%, -30%)' }} />

      {/* Floating micro dot decorations */}
      <div className="absolute top-[20%] right-[6%] w-3 h-3 rounded-full pointer-events-none animate-float-medium"
        style={{ background: '#F07339', opacity: 0.35, animationDelay: '0.5s' }} />
      <div className="absolute bottom-[25%] left-[4%] w-4 h-4 rounded-full pointer-events-none animate-float-slow"
        style={{ background: '#F7C948', opacity: 0.3, animationDelay: '1.5s' }} />
      <div className="absolute top-[60%] right-[4%] w-2 h-2 rounded-full pointer-events-none animate-float-fast"
        style={{ background: '#6BAF65', opacity: 0.4 }} />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
        <div
          ref={ref}
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(40px)', transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-1 rounded-full" style={{ background: 'linear-gradient(90deg, #F07339, #F7C948)' }} />
            <span className="text-[#F07339] text-xs font-bold uppercase tracking-[0.2em]">Program &amp; Taxe</span>
          </div>
          <h2 className="font-playfair text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-10 sm:mb-14">
            Program adaptat<br />
            <span style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              nevoilor familiei
            </span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 items-start">
            {/* LEFT: intro + program options */}
            <div className="lg:col-span-5">
              <p className="text-gray-500 text-base leading-relaxed mb-3">
                SMART KIDS înțelege că familia ta are un program propriu și că logistica zilnică contează.
                De aceea, oferim două opțiuni clare — fără complicații.
              </p>
              <p className="text-gray-500 text-base leading-relaxed mb-8">
                Ambele programe includ masă de prânz. Activitățile extracurriculare și supravegherea 
                sunt disponibile în programul lung. Detaliile complete — inclusiv taxele pe fiecare 
                ciclu — sunt prezentate la vizita de informare, personalizat pentru nevoile copilului tău.
              </p>

              {/* ── Program options with emphasis hierarchy ── */}
              <div className="flex flex-col gap-4 mb-8">
                {programs.map((prog, idx) => (
                  <div
                    key={prog.title}
                    className="relative rounded-2xl p-5 overflow-hidden cursor-default transition-all duration-300"
                    style={{
                      background: prog.featured
                        ? 'linear-gradient(135deg, #FFF4EC, #FEF0E3)'
                        : '#FAFAFA',
                      border: prog.featured
                        ? '2px solid rgba(240,115,57,0.3)'
                        : '1px solid rgba(0,0,0,0.06)',
                      transform: (hoveredProg === idx || prog.featured) ? 'translateX(4px)' : 'translateX(0)',
                    }}
                    onMouseEnter={() => setHoveredProg(idx)}
                    onMouseLeave={() => setHoveredProg(null)}
                  >
                    {/* "Recomandat" badge — inline on mobile, absolute on sm+ */}
                    {prog.featured && (
                      <div className="flex sm:hidden items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-bold mb-3 w-fit"
                        style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)' }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse inline-block" />
                        Recomandat
                      </div>
                    )}
                    {prog.featured && (
                      <div className="hidden sm:flex absolute top-4 right-4 items-center gap-1.5 px-3 py-1 rounded-full text-white text-xs font-bold"
                        style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)' }}>
                        <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-pulse inline-block" />
                        Recomandat
                      </div>
                    )}

                    <div className="flex items-start gap-4 sm:pr-24">
                      <div
                        className="w-11 h-11 flex items-center justify-center rounded-xl flex-shrink-0 transition-all duration-300"
                        style={{ background: `linear-gradient(135deg, ${prog.color}25, ${prog.color}10)` }}
                      >
                        <i className={`${prog.icon} text-lg`} style={{ color: prog.color }} />
                      </div>
                      <div>
                        <div className="flex items-baseline gap-3 mb-1">
                          <p className="font-bold text-gray-800"
                            style={{ fontSize: prog.featured ? '16px' : '14px' }}>
                            {prog.title}
                          </p>
                          <span className="font-bold text-sm"
                            style={{ color: prog.color }}>
                            {prog.time}
                          </span>
                        </div>
                        <p className="text-gray-500 text-sm leading-relaxed">{prog.desc}</p>
                      </div>
                    </div>

                    {/* Accent left bar */}
                    {prog.featured && (
                      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-2xl"
                        style={{ background: `linear-gradient(to bottom, ${prog.color}, ${prog.color}60)` }} />
                    )}
                  </div>
                ))}
              </div>

              <div className="flex justify-center sm:justify-start">
                <button
                  onClick={onBookVisit}
                  className="relative overflow-hidden inline-flex items-center justify-center gap-3 px-8 py-4 font-bold text-white rounded-full cursor-pointer whitespace-nowrap shimmer-btn transition-all duration-200 hover:scale-105 w-full sm:w-auto"
                  style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)' }}
                >
                  <span className="w-5 h-5 flex items-center justify-center"><i className="ri-calendar-2-line" /></span>
                  Programează o vizită
                </button>
              </div>
            </div>

            {/* RIGHT: cycle cards */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {cycles.map((c, idx) => (
                  <div
                    key={c.label}
                    className="relative rounded-3xl p-6 cursor-default group transition-all duration-300 hover:-translate-y-2"
                    style={{
                      background: `${c.color}07`,
                      border: `1px solid ${c.color}20`,
                      transitionDelay: `${idx * 60}ms`,
                    }}
                  >
                    <div className="w-10 h-10 flex items-center justify-center rounded-xl mb-4 transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${c.color}18` }}>
                      <i className={`${c.icon} text-lg`} style={{ color: c.color }} />
                    </div>
                    <p className="font-bold text-gray-800 mb-0.5">{c.label}</p>
                    <p className="text-gray-400 text-xs mb-4">{c.age}</p>
                    <div className="h-px w-full mb-4 transition-all duration-300"
                      style={{ background: `linear-gradient(90deg, ${c.color}40, transparent)` }} />
                    <div className="flex items-center justify-between">
                      <span className="text-gray-400 text-xs italic">Taxe detaliate</span>
                      <span className="text-xs font-semibold px-3 py-1 rounded-full"
                        style={{ background: `${c.color}15`, color: c.color }}>la vizită</span>
                    </div>
                  </div>
                ))}
              </div>
              {/* Info card — full width, below grid */}
              <div className="mt-4 rounded-2xl p-5"
                style={{ background: 'linear-gradient(135deg, rgba(240,115,57,0.06), rgba(247,201,72,0.04))', border: '1px solid rgba(240,115,57,0.12)' }}>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)' }}>
                    <i className="ri-lightbulb-line text-white text-sm" />
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    La vizita de prezentare, echipa SMART KIDS îți oferă toate informațiile 
                    despre taxe, programe și posibilitățile de înscriere.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SVG wave bottom into Diferentiator (dark) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,24 C360,56 720,0 1080,32 C1260,48 1380,12 1440,24 L1440,56 L0,56 Z" fill="#1C120A" />
        </svg>
      </div>
    </section>
  );
}
