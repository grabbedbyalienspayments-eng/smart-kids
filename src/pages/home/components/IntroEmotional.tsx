import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

export default function IntroEmotional() {
  const { ref: ref1, visible: v1 } = useScrollAnimation(0.15);
  const { ref: ref2, visible: v2 } = useScrollAnimation(0.15);

  return (
    <section id="despre" className="relative pt-0 pb-8 sm:py-28 bg-[#FDF8F3] overflow-hidden">
      {/* Decorative background blob - smaller on mobile */}
      <div className="absolute top-0 right-0 w-[300px] sm:w-[600px] h-[300px] sm:h-[600px] rounded-full pointer-events-none opacity-40"
        style={{ background: 'radial-gradient(circle, #F5A97F33 0%, transparent 70%)', transform: 'translate(30%, -30%)' }} />
      <div className="absolute bottom-0 left-0 w-[200px] sm:w-[400px] h-[200px] sm:h-[400px] rounded-full pointer-events-none opacity-30"
        style={{ background: 'radial-gradient(circle, #F7C94833 0%, transparent 70%)', transform: 'translate(-30%, 30%)' }} />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 relative z-10">
        {/* Top editorial layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center mb-6 lg:mb-24">
          {/* Left: GIANT decorative stats */}
          <div
            ref={ref1}
            className="relative overflow-visible"
            style={{ opacity: v1 ? 1 : 0, transform: v1 ? 'translateX(0)' : 'translateX(-60px)', transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1)' }}
          >
            <div className="flex flex-col gap-0">
              {[
                { val: '15+', label: 'ani de experiență educațională', delay: '0ms' },
                { val: '600+', label: 'elevi alături de noi', delay: '150ms' },
                { val: '2', label: 'sedii dedicate în București', delay: '300ms' },
              ].map((stat, i) => (
                <div
                  key={stat.val}
                  className="relative overflow-visible group"
                  style={{ transitionDelay: stat.delay }}
                >
                  <div className="flex items-baseline gap-4 sm:gap-5 py-5 sm:py-6 border-b border-gray-200 group-hover:border-[#F07339] transition-colors duration-300">
                    <span
                      className="font-playfair font-bold leading-none overflow-visible block"
                      style={{
                        fontSize: i === 0 ? 'clamp(60px, 10vw, 96px)' : i === 1 ? 'clamp(52px, 9vw, 84px)' : 'clamp(48px, 8vw, 74px)',
                        background: 'linear-gradient(135deg, #F07339, #F7C948)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        paddingTop: '6px',
                        paddingBottom: '6px',
                      }}>
                      {stat.val}
                    </span>
                    <span className="text-gray-500 text-sm sm:text-base font-medium leading-tight max-w-[160px]">
                      {stat.label}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: emotional text */}
          <div
            ref={ref2}
            style={{ opacity: v2 ? 1 : 0, transform: v2 ? 'translateX(0)' : 'translateX(60px)', transition: 'all 1s cubic-bezier(0.22, 1, 0.36, 1) 0.2s' }}
          >
            <div className="relative">
              {/* Giant decorative quote mark — hidden on small screens */}
              <div className="hidden sm:block absolute -top-8 -left-4 font-playfair font-bold leading-none text-[180px] text-[#F07339]/10 pointer-events-none select-none">
                &ldquo;
              </div>
              <div className="relative z-10">
                <div className="w-10 h-1 bg-[#F07339] rounded-full mb-5 sm:mb-6" />
                <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-5 sm:mb-6">
                  Bine ai venit<br />
                  <em className="not-italic" style={{ background: 'linear-gradient(135deg, #F07339, #E8602A)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                    la SMART KIDS
                  </em>
                </h2>
                <p className="text-gray-500 text-base sm:text-lg leading-relaxed mb-4">
                  Da, cu tine vorbim. Știm că alegerea unei instituții educaționale este una dintre
                  cele mai importante decizii pe care le poți lua ca părinte — și că nu o iei ușor.
                </p>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4">
                  SMART KIDS este o <strong className="text-gray-800 font-semibold">instituție educațională privată completă</strong> — 
                  cu grădiniță, școală primară, gimnaziu și liceu sub același acoperiș. Nu trebuie 
                  să cauți un alt mediu la fiecare etapă importantă din viața copilului tău.
                </p>
                <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-4">
                  Suntem construiți pe <strong className="text-gray-800 font-semibold">stabilitate, orientare și încredere educațională</strong>.
                  Asta înseamnă că profesorii îi cunosc pe copii în profunzime, că tranzițiile 
                  se fac firesc, și că familia are mereu un interlocutor real.
                </p>
                <p className="text-gray-500 text-base leading-relaxed">
                  A alege SMART KIDS înseamnă a alege un <em className="text-gray-700 not-italic font-medium">mediu pe termen lung</em> — 
                  unul în care copilul crește la fel cu cei din jur, în același ritm, cu aceleași valori.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SVG wave bottom — into ContinuitateEducationala (white) */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none" style={{ lineHeight: 0 }}>
        <svg viewBox="0 0 1440 56" preserveAspectRatio="none" style={{ width: '100%', height: '56px', display: 'block' }}>
          <path d="M0,20 C180,56 540,0 720,28 C900,56 1260,0 1440,28 L1440,56 L0,56 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
