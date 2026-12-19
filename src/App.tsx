/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {ExperienceSection} from './components/ExperienceSection';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {PortfolioSection} from './components/PortfolioSection';
import {ServicesSection} from './components/ServicesSection';
import {SkillsSection} from './components/SkillsSection';

export default function App() {
  const [inquiryRequest, setInquiryRequest] = useState({subject: '', token: 0});

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      element.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleInquire = (subject: string) => {
    setInquiryRequest((prev) => ({subject, token: prev.token + 1}));
    scrollToSection('contact');
  };

  return (
    <div className="min-h-screen bg-[#0B0B0D] text-[#F5F3EF]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-sm focus:bg-[#C9A45C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#0B0B0D]"
      >
        Skip to main content
      </a>

      <Navbar onOpenInquiry={() => handleInquire('New Project or Collaboration Inquiry')} />

      <main id="main-content">
        <HeroSection
          onExploreWork={() => scrollToSection('portfolio')}
          onLetsTalk={() => handleInquire("Let's Discuss a Project")}
        />
        <AboutSection />
        <SkillsSection />
        <PortfolioSection onInquire={handleInquire} />
        <ServicesSection onInquire={handleInquire} />
        <ExperienceSection />
        <ContactSection inquiryRequest={inquiryRequest} />
      </main>

      <Footer />
    </div>
  );
}
