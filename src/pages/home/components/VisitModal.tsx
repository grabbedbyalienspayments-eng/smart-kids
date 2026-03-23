import { useState, useEffect } from 'react';

interface VisitModalProps {
  open: boolean;
  onClose: () => void;
}

const FORM_URL = 'https://readdy.ai/api/form/d6upgftt4s7j0tv5i7t0';

export default function VisitModal({ open, onClose }: VisitModalProps) {
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [charCount, setCharCount] = useState(0);
  const [gdprError, setGdprError] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      setStatus('idle');
      setCharCount(0);
      setGdprError(false);
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot check
    const honeypot = data.get('_website') as string;
    if (honeypot) return;

    // GDPR check
    if (!data.get('gdpr')) {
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

    setStatus('loading');
    try {
      const res = await fetch(FORM_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: params.toString(),
      });
      if (res.ok) { setStatus('success'); form.reset(); setCharCount(0); }
      else setStatus('error');
    } catch { setStatus('error'); }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white px-8 pt-7 pb-4 border-b border-gray-100 z-10 flex items-center justify-between">
          <div>
            <h2 className="font-playfair text-2xl font-bold text-gray-900">Programează o vizită</h2>
            <p className="text-gray-400 text-sm mt-0.5">Răspundem în cel mai scurt timp.</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer text-gray-600 transition-colors">
            <i className="ri-close-line text-lg" />
          </button>
        </div>

        <div className="px-8 py-6">
          {status === 'success' ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-4">
                <i className="ri-check-line text-2xl text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Mulțumim!</h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                Cererea ta a fost primită. Echipa SMART KIDS te va contacta în cel mai scurt timp.
              </p>
              <button onClick={onClose} className="mt-6 px-8 py-3 bg-[#F07339] text-white font-semibold rounded-full hover:bg-[#d9622e] cursor-pointer whitespace-nowrap transition-colors">
                Închide
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} data-readdy-form className="flex flex-col gap-4">
              {/* Honeypot */}
              <input type="text" name="_website" tabIndex={-1} autoComplete="off" style={{ display: 'none', position: 'absolute', left: '-9999px' }} />

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Nume și prenume <span className="text-[#F07339]">*</span></label>
                <input type="text" name="nume" required placeholder="ex: Maria Popescu"
                  className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F07339] transition-colors" />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Telefon <span className="text-[#F07339]">*</span></label>
                <input type="tel" name="telefon" required placeholder="ex: 0740 000 000"
                  className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F07339] transition-colors" />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Email <span className="text-[#F07339]">*</span></label>
                <input type="email" name="email" required placeholder="ex: maria@email.com"
                  className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F07339] transition-colors" />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-gray-700">Mesaj</label>
                <textarea name="mesaj" rows={3} maxLength={500}
                  placeholder="Spune-ne mai multe despre ce te interesează..."
                  onChange={(e) => setCharCount(e.target.value.length)}
                  className="px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#F07339] transition-colors resize-none" />
                <p className={`text-xs text-right ${charCount > 490 ? 'text-red-500' : 'text-gray-400'}`}>{charCount}/500</p>
              </div>

              {/* GDPR */}
              <div className="flex items-start gap-3">
                <input type="checkbox" name="gdpr" id="gdpr-modal"
                  className="mt-0.5 w-4 h-4 accent-[#F07339] cursor-pointer flex-shrink-0"
                  onChange={() => setGdprError(false)} />
                <label htmlFor="gdpr-modal" className="text-xs text-gray-500 leading-relaxed cursor-pointer">
                  Sunt de acord cu prelucrarea datelor mele conform{' '}
                  <button type="button"
                    onClick={() => { onClose(); setTimeout(() => document.querySelector('#politica-confidentialitate')?.scrollIntoView({ behavior: 'smooth' }), 300); }}
                    className="text-[#F07339] hover:underline cursor-pointer">
                    Politicii de Confidențialitate
                  </button>. <span className="text-[#F07339]">*</span>
                </label>
              </div>
              {gdprError && <p className="text-xs text-red-500 -mt-2">Acordul GDPR este obligatoriu.</p>}

              {status === 'error' && (
                <p className="text-sm text-red-500 bg-red-50 px-4 py-3 rounded-xl">A apărut o eroare. Încearcă din nou.</p>
              )}

              <button type="submit" disabled={status === 'loading'}
                className="w-full py-3.5 bg-[#F07339] text-white font-bold rounded-full hover:bg-[#d9622e] transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap mt-1">
                {status === 'loading' ? (
                  <span className="flex items-center justify-center gap-2"><i className="ri-loader-4-line animate-spin" /> Se trimite...</span>
                ) : 'Trimite cererea'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
