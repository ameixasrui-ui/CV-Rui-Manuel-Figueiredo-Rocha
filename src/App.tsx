/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { ContextMenu } from './components/ContextMenu';
import { EducationSection } from './components/EducationSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InteractiveBackdrop } from './components/InteractiveBackdrop';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { personalInfo } from './data/cvData';

export default function App() {
  useEffect(() => {
    document.title = `${personalInfo.shortName} — Portefólio Profissional`;
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#E6F4FB] text-[#001021]">
        <InteractiveBackdrop />

        <div className="relative z-10">
          <a
            href="#conteudo-principal"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#034748] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
          >
            Saltar para o conteúdo principal
          </a>

          <Header />

          <main id="conteudo-principal">
            <Hero />
            <AboutSection />
            <ExperienceSection />
            <EducationSection />
            <SkillsSection />
            <ProjectsSection />
          </main>

          <ContactSection />
        </div>

        <ContextMenu />
      </div>
    </MotionConfig>
  );
}
