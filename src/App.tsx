import { useState } from 'react';
import Hero from '@/components/Hero';
import Methods from '@/components/Methods';
import Pricing from '@/components/Pricing';
import FaqFooter from '@/components/FaqFooter';
import LeadModal from '@/components/LeadModal';
import About from '@/components/About';

type Plan = 'mensal' | 'trimestral' | 'anual';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<Plan | null>(null);

  const openModal = (plan: Plan | null) => {
    setSelectedPlan(plan);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Hero onCtaClick={() => openModal(null)} />
      <About />
      <Methods />
      <Pricing onSelect={(plan) => openModal(plan)} />
      <FaqFooter onCtaClick={() => openModal(null)} />
      <LeadModal
        open={modalOpen}
        plan={selectedPlan}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
