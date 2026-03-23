import { useEffect } from 'react';

const legalSections = [
  {
    id: 'politica-confidentialitate',
    title: 'Politica de Confidențialitate',
    icon: 'ri-shield-user-line',
    content: `
**1. Responsabilul cu prelucrarea datelor**
SMART KIDS — Instituție Educațională Privată, cu sediile în București, Sectorul 1 și Sectorul 3 (denumită în continuare „SMART KIDS" sau „noi"), prelucrează datele dumneavoastră personale în calitate de operator.

**2. Datele colectate**
Colectăm datele pe care ni le furnizați direct prin formularele de contact și de programare a vizitelor: nume și prenume, adresă de email, număr de telefon, vârsta copilului și mesajul opțional. Nu colectăm date sensibile.

**3. Scopul prelucrării**
Datele sunt utilizate exclusiv pentru:
– Procesarea cererilor de vizite și informații
– Comunicarea cu părinții interesați de oferta educațională
– Respectarea obligațiilor legale

**4. Temeiul legal**
Prelucrarea se bazează pe consimțământul explicit acordat la trimiterea formularului (Art. 6 alin. 1 lit. a GDPR) sau pe interesul legitim al SMART KIDS (Art. 6 alin. 1 lit. f GDPR).

**5. Durata stocării**
Datele sunt stocate pe durata necesară îndeplinirii scopului colectării, dar nu mai mult de 2 ani de la ultima interacțiune, cu excepția cazului în care legea prevede altfel.

**6. Drepturile dumneavoastră**
Conform GDPR, aveți dreptul la: acces, rectificare, ștergere, restricționarea prelucrării, portabilitate și opoziție. Puteți exercita aceste drepturi scriind la contact@smartkids.ro.

**7. Contact**
Pentru orice întrebări legate de prelucrarea datelor: contact@smartkids.ro
    `,
  },
  {
    id: 'politica-cookies',
    title: 'Politica Cookies',
    icon: 'ri-cookie-line',
    content: `
**Ce sunt cookie-urile?**
Cookie-urile sunt fișiere text mici stocate în browserul dumneavoastră atunci când vizitați un site web.

**Tipuri de cookie-uri utilizate**

**Cookie-uri strict necesare**
Acestea sunt esențiale pentru funcționarea corectă a site-ului și nu pot fi dezactivate. Includ cookie-urile de sesiune și cele necesare pentru securitatea formularelor. Nu stochează informații personale identificabile.

**Cookie-uri funcționale**
Permit site-ului să rețină preferințele dumneavoastră (de ex. limba, ultima pagină vizitată) pentru o experiență îmbunătățită. Pot fi dezactivate, dar funcționalitatea site-ului poate fi afectată.

**Ce NU folosim**
– Cookie-uri de analytics (Google Analytics, Hotjar etc.)
– Cookie-uri de marketing sau retargeting
– Pixeli de urmărire (Facebook Pixel, Google Ads etc.)
– Scripturi externe de urmărire a comportamentului

**Cum controlați cookie-urile?**
Puteți gestiona sau șterge cookie-urile din setările browserului dumneavoastră. Consultați documentația browserului (Chrome, Firefox, Safari, Edge) pentru instrucțiuni detaliate.

**Contact**
Pentru întrebări despre politica noastră de cookies: contact@smartkids.ro
    `,
  },
  {
    id: 'termeni-conditii',
    title: 'Termeni și Condiții',
    icon: 'ri-file-text-line',
    content: `
**1. Acceptarea termenilor**
Accesând și utilizând site-ul SMART KIDS, acceptați în totalitate termenii și condițiile prezente. Dacă nu sunteți de acord, vă rugăm să nu utilizați acest site.

**2. Proprietatea intelectuală**
Toate conținuturile acestui site (texte, imagini, logo, grafice) aparțin SMART KIDS și sunt protejate de legislația privind drepturile de autor. Reproducerea fără acordul scris al SMART KIDS este interzisă.

**3. Utilizarea site-ului**
Site-ul este destinat exclusiv informării părinților și persoanelor interesate de oferta educațională SMART KIDS. Utilizarea în scopuri comerciale sau frauduloase este strict interzisă.

**4. Formulare și comunicare**
Datele transmise prin formularele de contact sunt utilizate exclusiv în scopul descris în Politica de Confidențialitate. SMART KIDS nu garantează un timp de răspuns, dar se angajează să răspundă în cel mai scurt timp posibil.

**5. Limitarea răspunderii**
SMART KIDS depune toate eforturile pentru acuratețea informațiilor prezentate, dar nu garantează că acestea sunt complete, actualizate sau lipsite de erori. Informațiile privind taxele și programele sunt orientative și pot fi actualizate.

**6. Linkuri externe**
Site-ul poate conține linkuri către site-uri externe (Google Maps, rețele sociale). SMART KIDS nu este responsabil pentru conținutul acestora.

**7. Modificări**
SMART KIDS își rezervă dreptul de a modifica acești termeni în orice moment. Versiunea actualizată va fi publicată pe acest site.

**8. Legislație aplicabilă**
Acești termeni sunt guvernați de legislația română. Orice litigiu va fi soluționat de instanțele competente din București.

**Contact:** contact@smartkids.ro
    `,
  },
];

function renderContent(text: string) {
  return text.split('\n').map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={idx} className="h-2" />;
    if (trimmed.startsWith('**') && trimmed.endsWith('**')) {
      return (
        <p key={idx} className="font-semibold text-gray-800 text-sm mt-4 mb-1">
          {trimmed.replace(/\*\*/g, '')}
        </p>
      );
    }
    if (trimmed.startsWith('–')) {
      return (
        <p key={idx} className="text-gray-600 text-sm pl-4">
          {trimmed}
        </p>
      );
    }
    return (
      <p key={idx} className="text-gray-600 text-sm leading-relaxed">
        {trimmed}
      </p>
    );
  });
}

interface LegalModalProps {
  doc: string | null;
  onClose: () => void;
}

export default function LegalModal({ doc, onClose }: LegalModalProps) {
  const section = legalSections.find((s) => s.id === doc) ?? null;

  useEffect(() => {
    if (doc) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [doc]);

  if (!section) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center"
      style={{ background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(8px)' }}
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-2xl max-h-[88vh] sm:max-h-[78vh] flex flex-col rounded-t-3xl sm:rounded-3xl overflow-hidden"
        style={{ background: '#fff' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-5 border-b border-gray-100 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl"
              style={{ background: 'linear-gradient(135deg, rgba(240,115,57,0.15), rgba(247,201,72,0.1))' }}>
              <i className={`${section.icon} text-[#F07339] text-lg`} />
            </div>
            <h3 className="font-playfair font-bold text-gray-900 text-lg leading-tight">
              {section.title}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer flex-shrink-0"
          >
            <i className="ri-close-line text-gray-600 text-base" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="overflow-y-auto flex-1 px-6 pt-4 pb-8">
          <div className="max-w-xl">
            {renderContent(section.content)}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-100 flex-shrink-0 bg-[#FAFAFA]">
          <p className="text-gray-400 text-xs">
            SMART KIDS — Instituție Educațională Privată, București · contact@smartkids.ro
          </p>
        </div>
      </div>
    </div>
  );
}
