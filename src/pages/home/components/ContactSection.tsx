import { useState } from 'react';
import { useScrollAnimation } from '../../../hooks/useScrollAnimation';

const CONTACT_FORM_URL = 'https://readdy.ai/api/form/d6upjq7b245v7h34ofkg';

const sedii = [
  {
    id: 1,
    name: 'Sediul 1 — Sectorul 1',
    address: 'Str. Educației nr. 5, București, Sector 1',
    phone: '+40 721 000 000',
    email: 'contact@smartkids.ro',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d91239.36065577707!2d25.97258915!3d44.43706595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1ff4770adb5b7%3A0x58125cfb60cf1d55!2sBucharest%2C%20Romania!5e0!3m2!1sen!2sro!4v1710000000000',
    mapsLink: 'https://maps.google.com/?q=Bucharest+Sector+1+Romania',
  },
  {
    id: 2,
    name: 'Sediul 2 — Sectorul 3',
    address: 'Str. Cunoașterii nr. 12, București, Sector 3',
    phone: '+40 721 000 001',
    email: 'contact@smartkids.ro',
    mapSrc:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d91239.36065577707!2d26.12258915!3d44.42706595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1f8ac0a8e2e3d%3A0x8e61e4cbaf4f0ab9!2sBucharest%2C%20Sector%203!5e0!3m2!1sen!2sro!4v1710000000001',
    mapsLink: 'https://maps.google.com/?q=Bucharest+Sector+3+Romania',
  },
];

interface ContactSectionProps {
  onOpenLegal: (doc: string) => void;
}

export default function ContactSection({ onOpenLegal }: ContactSectionProps) {
  const { ref, visible } = useScrollAnimation(0.1);
  const [activeSediu, setActiveSediu] = useState(0);
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [charCount, setCharCount] = useState(0);
  const [gdprError, setGdprError] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot check
    const honeypot = data.get('_website') as string;
    if (honeypot) return;

    // GDPR check
    const gdpr = data.get('gdpr');
    if (!gdpr) {
      setGdprError(true);
      return;
    }
    setGdprError(false);

    const mesaj = data.get('mesaj') as string || '';
    if (mesaj.length > 500) return;

    const params = new URLSearchParams();
    data.forEach((value, key) => {
      if (key !== '_website') params.append(key, value as string);
    });

    setFormStatus('loading');
    try {
      const res = await fetch(CONTACT_FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      });
      if (res.ok) {
        setFormStatus('success');
        form.reset();
        setCharCount(0);
      } else {
        setFormStatus('error');
      }
    } catch {
      setFormStatus('error');
    }
  };

  const sediu = sedii[activeSediu];

  return (
    <section id="contact" className="py-28 bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div
          ref={ref}
          className={`transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {/* Header */}
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-1 bg-[#F07339] rounded-full" />
            <span className="text-[#F07339] text-sm font-semibold uppercase tracking-wider">Contact</span>
          </div>
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-10 sm:mb-14">
            Vino să ne cunoști
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
            {/* LEFT — Info + Map */}
            <div>
              {/* Sediu selector */}
              <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
                {sedii.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setActiveSediu(idx)}
                    className={`px-4 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap border ${
                      activeSediu === idx
                        ? 'bg-[#F07339] text-white border-[#F07339]'
                        : 'bg-white text-gray-600 border-gray-200 hover:border-[#F07339] hover:text-[#F07339]'
                    }`}
                  >
                    {s.name}
                  </button>
                ))}
              </div>

              {/* Contact info */}
              <div className="flex flex-col gap-3 mb-6">
                {[
                  { icon: 'ri-map-pin-2-line', text: sediu.address, href: sediu.mapsLink },
                  { icon: 'ri-phone-line', text: sediu.phone, href: `tel:${sediu.phone.replace(/\s/g, '')}` },
                  { icon: 'ri-mail-line', text: sediu.email, href: `mailto:${sediu.email}` },
                  { icon: 'ri-whatsapp-line', text: 'Scrie-ne pe WhatsApp', href: `https://wa.me/${sediu.phone.replace(/\D/g, '')}` },
                ].map((item) => (
                  <a
                    key={item.text}
                    href={item.href}
                    target={item.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer nofollow"
                    className="flex items-center gap-3 group cursor-pointer"
                  >
                    <div className="w-9 h-9 flex items-center justify-center bg-[#FDF8F3] rounded-lg flex-shrink-0 group-hover:bg-orange-100 transition-colors">
                      <i className={`${item.icon} text-[#F07339]`} />
                    </div>
                    <span className="text-sm text-gray-700 group-hover:text-[#F07339] transition-colors">
                      {item.text}
                    </span>
                  </a>
                ))}
              </div>

              {/* Google Maps Embed */}
              <div className="rounded-2xl overflow-hidden border border-gray-100" style={{ height: '280px' }}>
                <iframe
                  src={sediu.mapSrc}
                  width="100%"
                  height="280"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Hartă ${sediu.name}`}
                />
              </div>

              <a
                href={sediu.mapsLink}
                target="_blank"
                rel="noopener noreferrer nofollow"
                className="inline-flex items-center gap-2 mt-4 text-sm text-[#F07339] font-medium hover:underline cursor-pointer"
              >
                <span className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-external-link-line" />
                </span>
                Deschide în Google Maps
              </a>
            </div>

            {/* RIGHT — Form */}
            <div className="bg-[#FDF8F3] rounded-3xl p-8 border border-orange-50">
              <h3 className="font-playfair text-2xl font-bold text-gray-900 mb-2">
                Programează o vizită
              </h3>
              <p className="text-gray-500 text-sm mb-6">
                Completează formularul și te contactăm în cel mai scurt timp.
              </p>

              {formStatus === 'success' ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                    <i className="ri-check-line text-2xl text-green-600" />
                  </div>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">Mulțumim!</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Cererea ta a fost trimisă. Un coleg din echipa SMART KIDS te va contacta în curând.
                  </p>
                  <button
                    onClick={() => setFormStatus('idle')}
                    className="mt-6 px-8 py-3 bg-[#F07339] text-white font-semibold rounded-full text-sm hover:bg-[#d9622e] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Trimite o altă cerere
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  data-readdy-form
                  className="flex flex-col gap-4"
                >
                  {/* Honeypot — hidden from humans */}
                  <input
                    type="text"
                    name="_website"
                    tabIndex={-1}
                    autoComplete="off"
                    style={{ display: 'none', position: 'absolute', left: '-9999px' }}
                  />

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-gray-700">
                      Nume și prenume <span className="text-[#F07339]">*</span>
                    </label>
                    <input
                      type="text"
                      name="nume"
                      required
                      placeholder="ex: Maria Popescu"
                      className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F07339] focus:ring-1 focus:ring-[#F07339]/20 transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-gray-700">
                      Telefon <span className="text-[#F07339]">*</span>
                    </label>
                    <input
                      type="tel"
                      name="telefon"
                      required
                      placeholder="ex: 0740 000 000"
                      className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F07339] focus:ring-1 focus:ring-[#F07339]/20 transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-gray-700">
                      Email <span className="text-[#F07339]">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="ex: maria@email.com"
                      className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F07339] focus:ring-1 focus:ring-[#F07339]/20 transition-all"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="text-sm font-semibold text-gray-700">Mesaj</label>
                    <textarea
                      name="mesaj"
                      rows={3}
                      maxLength={500}
                      placeholder="Spune-ne mai multe despre ce te interesează..."
                      onChange={(e) => setCharCount(e.target.value.length)}
                      className="w-full px-4 py-4 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F07339] focus:ring-1 focus:ring-[#F07339]/20 transition-all resize-none"
                    />
                    <p className={`text-xs text-right ${charCount > 490 ? 'text-red-500' : 'text-gray-400'}`}>
                      {charCount}/500
                    </p>
                  </div>

                  {/* GDPR */}
                  <div className="flex items-start gap-3 py-1">
                    <input
                      type="checkbox"
                      name="gdpr"
                      id="gdpr-contact"
                      className="mt-1 w-4 h-4 accent-[#F07339] cursor-pointer flex-shrink-0"
                      onChange={() => setGdprError(false)}
                    />
                    <label htmlFor="gdpr-contact" className="text-xs text-gray-500 leading-relaxed cursor-pointer">
                      Sunt de acord cu{' '}
                      <button
                        type="button"
                        onClick={() => onOpenLegal('politica-confidentialitate')}
                        className="text-[#F07339] hover:underline cursor-pointer font-medium"
                      >
                        Politica de Confidențialitate
                      </button>{' '}
                      și prelucrarea datelor mele personale în scopul procesării acestei cereri.{' '}
                      <span className="text-[#F07339]">*</span>
                    </label>
                  </div>
                  {gdprError && (
                    <p className="text-xs text-red-500 -mt-2">
                      Trebuie să accepți politica de confidențialitate pentru a continua.
                    </p>
                  )}

                  {formStatus === 'error' && (
                    <p className="text-sm text-red-500 bg-red-50 px-4 py-3 rounded-xl">
                      A apărut o eroare. Te rugăm să încerci din nou.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={formStatus === 'loading'}
                    className="w-full py-3.5 bg-[#F07339] text-white font-bold rounded-full hover:bg-[#d9622e] transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    {formStatus === 'loading' ? (
                      <span className="flex items-center justify-center gap-2">
                        <i className="ri-loader-4-line animate-spin" /> Se trimite...
                      </span>
                    ) : (
                      'Trimite cererea'
                    )}
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    Datele tale sunt protejate și nu vor fi partajate cu terți.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
