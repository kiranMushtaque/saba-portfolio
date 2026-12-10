/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import BackToTop from './components/BackToTop';
import BeyondWorkSection from './components/BeyondWorkSection';
import ContactSection from './components/ContactSection';
import CustomizeStudioDrawer from './components/CustomizeStudioDrawer';
import CvModal from './components/CvModal';
import EducationSection from './components/EducationSection';
import EventsSection from './components/EventsSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import MarqueeRibbon from './components/MarqueeRibbon';
import Navbar from './components/Navbar';
import PortfolioSection from './components/PortfolioSection';
import SkillsSection from './components/SkillsSection';
import { PortfolioOverridesProvider } from './context/PortfolioOverridesContext';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

  useEffect(() => {
    document.title = portfolioData.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', portfolioData.seo.description);
    }
  }, []);

  return (
    <PortfolioOverridesProvider>
      <div className="min-h-screen bg-[#0B0B0D] text-[#FAF8F5]">
        <Navbar />

        <main className="no-print">
          <HeroSection onOpenCv={() => setCvModalOpen(true)} />
          <MarqueeRibbon />
          <AboutSection />
          <ExperienceSection />
          <PortfolioSection />
          <EventsSection />
          <SkillsSection />
          <EducationSection />
          <BeyondWorkSection />
          <ContactSection onOpenCv={() => setCvModalOpen(true)} />
        </main>

        <Footer onOpenCustomize={() => setStudioOpen(true)} />
        <BackToTop />

        <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
        <CustomizeStudioDrawer
          isOpen={studioOpen}
          onClose={() => setStudioOpen(false)}
        />
      </div>
    </PortfolioOverridesProvider>
  );
}
