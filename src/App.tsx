/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import BeyondWorkSection from './components/BeyondWorkSection';
import ContactSection from './components/ContactSection';
import CvModal from './components/CvModal';
import EducationSection from './components/EducationSection';
import EventsSection from './components/EventsSection';
import ExperienceSection from './components/ExperienceSection';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import Navbar from './components/Navbar';
import PortfolioSection from './components/PortfolioSection';
import SkillsSection from './components/SkillsSection';
import { portfolioData } from './data/portfolioData';

export default function App() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  useEffect(() => {
    document.title = portfolioData.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', portfolioData.seo.description);
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#FAF8F5]">
      <Navbar />

      <main className="no-print">
        <HeroSection onOpenCv={() => setCvModalOpen(true)} />
        <AboutSection />
        <ExperienceSection />
        <PortfolioSection />
        <EventsSection />
        <SkillsSection />
        <EducationSection />
        <BeyondWorkSection />
        <ContactSection onOpenCv={() => setCvModalOpen(true)} />
      </main>

      <Footer />

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  );
}
