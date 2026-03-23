import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

interface CtaFinalSectionProps {
  onBookVisit: () => void;
}

export default function CtaFinalSection({ onBookVisit }: CtaFinalSectionProps) {
  const { ref, visible } = useScrollAnimation(0.15);

  return (
    <section className="relative pt-5 pb-16 sm:py-28 overflow-hidden">
      {/* Warm gradient background */}
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(135deg, #FFF4EC 0%, #FEF0E3 35%, #FFF8ED 65%, #FDF6F0 100%)' }} />

      {/* Giant decorative background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-playfair font-bold text-[300px] leading-none opacity-[0.025] whitespace-nowrap"
          style={{ color: '#F07339' }}>
          KIDS
        </span>
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(240,115,57,0.12) 0%, transparent 70%)', transform: 'translate(-30%, -30%)', animation: 'float-slow 8s ease-in-out infinite' }} />
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(247,201,72,0.14) 0%, transparent 70%)', transform: 'translate(30%, 30%)', animation: 'float-medium 6s ease-in-out infinite 1s' }} />

      {/* Content */}
      <div className="relative z-10 max-w-[1400px] mx-auto px-4 sm:px-8">
        <div
          ref={ref}
          className="max-w-3xl mx-auto text-center"
          style={{ opacity: visible ? 1 : 0, transform: visible ? 'translateY(0)' : 'translateY(50px)', transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)' }}
        >
          {/* Animated decorative element */}
          <div className="flex justify-center mb-8">
            <div className="relative w-20 h-20 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full animate-spin-slow"
                style={{ background: 'conic-gradient(from 0deg, #F07339, #F7C948, #F5A97F, #F07339)' }} />
              <div className="relative w-16 h-16 flex items-center justify-center bg-white rounded-full z-10">
                <i className="ri-star-smile-line text-2xl" style={{ color: '#F07339' }} />
              </div>
            </div>
          </div>

          <h2 className="font-playfair text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5 sm:mb-6">
            Alege în{' '}
            <span style={{ background: 'linear-gradient(135deg, #F07339, #F7C948)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
              cunoștință de cauză.
            </span>
          </h2>

          <p className="text-gray-500 text-lg sm:text-xl leading-relaxed mb-4 max-w-2xl mx-auto">
            Te invităm să ne cunoști, să vezi spațiile și să discuți cu echipa.
          </p>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-10 sm:mb-12 max-w-xl mx-auto">
            O vizită îți poate oferi claritatea de care ai nevoie pentru a lua 
            cea mai bună decizie pentru copilul tău.
          </p>

          <button
            onClick={onBookVisit}
            className="relative overflow-hidden inline-flex items-center gap-3 px-12 py-5 font-bold text-white rounded-full cursor-pointer whitespace-nowrap shimmer-btn text-base transition-all duration-200 hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)' }}
          >
            <span className="w-5 h-5 flex items-center justify-center"><i className="ri-calendar-2-line" /></span>
            Programează o vizită
          </button>

          <p className="mt-5 text-gray-400 text-sm">
            Răspundem în cel mai scurt timp. Fără angajamente.
          </p>

          {/* Three mini-trust signals */}
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 mt-10 sm:mt-12 pt-8 sm:pt-10 border-t border-gray-200">
            {[
              { icon: 'ri-shield-check-line', text: 'Mediu sigur' },
              { icon: 'ri-heart-line', text: 'Echipă dedicată' },
              { icon: 'ri-route-line', text: 'Continuitate totală' },
            ].map((t) => (
              <div key={t.text} className="flex items-center gap-2">
                <span className="w-8 h-8 flex items-center justify-center rounded-lg"
                  style={{ background: 'rgba(240,115,57,0.1)' }}>
                  <i className={`${t.icon} text-[#F07339]`} />
                </span>
                <span className="text-gray-500 text-sm font-medium">{t.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SVG wave bottom into ContactSection (white) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,20 C360,56 720,0 1080,36 C1260,52 1380,16 1440,28 L1440,56 L0,56 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
