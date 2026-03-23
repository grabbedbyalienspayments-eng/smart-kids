import { useState } from 'react';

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

function LegalItem({ section }: { section: typeof legalSections[0] }) {
  const [open, setOpen] = useState(false);

  const renderContent = (text: string) => {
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
  };

  return (
    <div id={section.id} className="border border-gray-200 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-5 bg-white hover:bg-[#FDF8F3] transition-colors cursor-pointer"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 flex items-center justify-center bg-orange-100 rounded-xl">
            <i className={`${section.icon} text-[#F07339] text-lg`} />
          </div>
          <span className="font-semibold text-gray-800 text-base">{section.title}</span>
        </div>
        <div className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 flex-shrink-0">
          <i className={`ri-arrow-${open ? 'up' : 'down'}-s-line text-gray-600`} />
        </div>
      </button>

      {open && (
        <div className="px-6 pb-6 pt-2 bg-white border-t border-gray-100">
          <div className="max-w-3xl">{renderContent(section.content)}</div>
        </div>
      )}
    </div>
  );
}

export default function LegalSection() {
  return (
    <section className="py-16 sm:py-20 bg-[#F5F0E8]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-1 bg-gray-400 rounded-full" />
          <span className="text-gray-400 text-sm font-semibold uppercase tracking-wider">Informații legale</span>
        </div>
        <h2 className="font-playfair text-3xl font-bold text-gray-700 mb-10">
          Documente & Politici
        </h2>
        <div className="flex flex-col gap-4">
          {legalSections.map((section) => (
            <LegalItem key={section.id} section={section} />
          ))}
        </div>
      </div>
    </section>
  );
}
