import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import IntroEmotional from './components/IntroEmotional';
import ContinuitateEducationala from './components/ContinuitateEducationala';
import BeneficiiSection from './components/BeneficiiSection';
import Facilitati from './components/Facilitati';
import Echipa from './components/Echipa';
import GalerieSection from './components/GalerieSection';
import ProgramTaxe from './components/ProgramTaxe';
import Diferentiator from './components/Diferentiator';
import CtaFinalSection from './components/CtaFinalSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import VisitModal from './components/VisitModal';
import LegalModal from './components/LegalModal';

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false);
  const [legalDoc, setLegalDoc] = useState<string | null>(null);
  const openModal = () => setModalOpen(true);

  return (
    <div className="min-h-screen font-nunito">
      <Header onBookVisit={openModal} />
      <main>
        <Hero onBookVisit={openModal} />
        <IntroEmotional />
        <ContinuitateEducationala onBookVisit={openModal} />
        <BeneficiiSection onBookVisit={openModal} />
        <Facilitati />
        <Echipa onBookVisit={openModal} />
        <GalerieSection />
        <ProgramTaxe onBookVisit={openModal} />
        <Diferentiator onBookVisit={openModal} />
        <CtaFinalSection onBookVisit={openModal} />
        <ContactSection onOpenLegal={setLegalDoc} />
        <Footer onBookVisit={openModal} onOpenLegal={setLegalDoc} />
      </main>
      <VisitModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <LegalModal doc={legalDoc} onClose={() => setLegalDoc(null)} />
    </div>
  );
}