import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Check, FileDown, Menu, X } from 'lucide-react';
import { personalInfo, projects } from '../data/cvData';
import { downloadBrandCvPdf } from '../utils/generateBrandCvPdf';

const navLinks = [
  { href: '#sobre', label: 'Sobre mim' },
  { href: '#experiencia', label: 'Experiência' },
  { href: '#formacao', label: 'Formação' },
  { href: '#competencias', label: 'Competências' },
  ...(projects.length > 0 ? [{ href: '#projetos', label: 'Projetos' }] : []),
  { href: '#contactos', label: 'Contactos' },
];

const monogram = personalInfo.shortName
  .split(/\s+/)
  .filter(Boolean)
  .slice(0, 2)
  .map((part) => part[0]?.toUpperCase() ?? '')
  .join('') || 'RF';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const scrollToSection = (e: MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleDownloadCv = async () => {
    if (downloading) return;
    setDownloading(true);
    const result = await downloadBrandCvPdf();
    setDownloading(false);
    if (result.ok) {
      setDownloaded(true);
      window.setTimeout(() => setDownloaded(false), 2400);
    }
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#1481BA]/25 bg-[#E6F4FB]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-8">
        <a
          href="#topo"
          onClick={(e) => scrollToSection(e, '#topo')}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#1481BA]/35 bg-white/90 font-display text-lg font-medium text-[#034748] transition-colors group-hover:border-[#1481BA] group-hover:bg-[#1481BA] group-hover:text-white">
            {monogram}
          </span>
          <span className="font-display text-2xl font-medium tracking-tight text-[#001021] transition-colors group-hover:text-[#034748]">
            {personalInfo.shortName}
          </span>
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="group relative shrink-0 whitespace-nowrap py-1 text-sm font-medium text-[#034748] transition-colors hover:text-[#1481BA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA]"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-[1.5px] origin-left scale-x-0 bg-[#1481BA] transition-transform duration-200 group-hover:scale-x-100"
              />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadCv}
            disabled={downloading}
            className="hidden min-h-[40px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#034748] px-4 py-2 text-sm font-medium text-white shadow-xs transition-all hover:bg-[#1481BA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA] focus-visible:ring-offset-2 disabled:opacity-70 sm:inline-flex"
          >
            {downloaded ? (
              <>
                <Check className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.8} />
                CV Transferido
              </>
            ) : (
              <>
                <FileDown className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.6} />
                {downloading ? 'A gerar PDF...' : 'Descarregar CV (PDF)'}
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-lg border border-[#1481BA]/30 bg-white/85 text-[#001021] transition-colors hover:border-[#1481BA] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" strokeWidth={1.6} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.6} />
            )}
          </button>
        </div>
      </div>

      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[2px] w-full origin-left bg-gradient-to-r from-[#034748] via-[#1481BA] to-[#11B5E4]"
        />
      )}

      {mobileOpen && (
        <div className="border-t border-[#1481BA]/20 bg-[#E6F4FB]/98 px-5 py-4 shadow-md md:hidden">
          <nav aria-label="Navegação móvel" className="flex flex-col gap-1.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => scrollToSection(e, link.href)}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium text-[#001021] transition-colors hover:bg-[#D7ECF7] hover:text-[#1481BA]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleDownloadCv}
              disabled={downloading}
              className="mt-2 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#034748] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1481BA] disabled:opacity-70"
            >
              {downloaded ? (
                <>
                  <Check className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.8} />
                  CV Transferido
                </>
              ) : (
                <>
                  <FileDown className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.6} />
                  {downloading ? 'A gerar PDF...' : 'Descarregar CV (PDF)'}
                </>
              )}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
