import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowDownRight,
  Briefcase,
  Calendar,
  Car,
  Check,
  Clock,
  Compass,
  FileDown,
  GraduationCap,
  Mail,
  MapPin,
  User,
} from 'lucide-react';
import { heroMetrics, personalInfo } from '../data/cvData';
import { downloadBrandCvPdf } from '../utils/generateBrandCvPdf';
import { SpotlightCard } from './SpotlightCard';

const metricIcons = [Clock, Briefcase, GraduationCap, Car];

export function Hero() {
  const [imgError, setImgError] = useState(false);
  const [downloaded, setDownloaded] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const scrollToTarget = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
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
  };

  return (
    <section
      id="topo"
      className="relative overflow-hidden border-b border-[#1481BA]/20 bg-gradient-to-b from-[#E6F4FB]/72 via-[#D7ECF7]/58 to-[#E6F4FB]/76 pt-12 pb-14 sm:pt-16 sm:pb-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#034748]"
            >
              <Compass className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
              <span>{personalInfo.kicker}</span>
            </motion.div>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-4xl font-normal leading-[1.06] tracking-tight text-[#001021] sm:text-5xl lg:text-[3.85rem]"
            >
              {personalInfo.fullName}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-xl italic text-[#034748] sm:text-2xl"
            >
              {personalInfo.profession}
            </motion.p>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-5 max-w-2xl text-base leading-relaxed text-[#001021]/85 sm:text-[1.0625rem]"
            >
              {personalInfo.heroSummary}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href="#contactos"
                onClick={(e) => scrollToTarget(e, 'contactos')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl bg-[#034748] px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#1481BA] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA] focus-visible:ring-offset-2"
              >
                <Mail className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.6} />
                Entrar em Contacto
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.6} />
              </a>

              <a
                href="#experiencia"
                onClick={(e) => scrollToTarget(e, 'experiencia')}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#1481BA]/40 bg-white/85 px-5 py-2.5 text-sm font-medium text-[#001021] shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1481BA] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA]"
              >
                <Briefcase className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
                Explorar Experiência
              </a>

              <button
                type="button"
                onClick={handleDownloadCv}
                disabled={downloading}
                className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-xl border border-[#034748]/25 bg-[#D7ECF7]/85 px-4 py-2.5 text-sm font-medium text-[#034748] transition-all hover:-translate-y-0.5 hover:border-[#1481BA] hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1481BA] disabled:opacity-70"
              >
                {downloaded ? (
                  <>
                    <Check className="h-4 w-4 text-[#1481BA]" strokeWidth={1.8} />
                    CV Transferido
                  </>
                ) : (
                  <>
                    <FileDown className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
                    {downloading ? 'A gerar PDF...' : 'Descarregar CV (PDF)'}
                  </>
                )}
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto w-full max-w-[330px] lg:col-span-5 lg:max-w-[360px]"
          >
            <SpotlightCard className="rounded-2xl border border-[#1481BA]/35 bg-white/90 p-3.5 shadow-sm transition-colors hover:border-[#1481BA]/65">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#1481BA]/20 bg-[#D7ECF7]">
                {!imgError ? (
                  <img
                    src={personalInfo.portraitUrl}
                    alt={`Fotografia de ${personalInfo.fullName}`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#D7ECF7] text-[#034748]">
                    <User className="h-20 w-20 opacity-60" strokeWidth={1.4} />
                  </div>
                )}
              </div>

              <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[#1481BA]/15 pt-3 text-xs text-[#034748]">
                <span className="flex items-center gap-1.5 font-medium">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#1481BA]" strokeWidth={1.6} />
                  <span className="truncate">{personalInfo.regionSummary}</span>
                </span>
                <span className="flex shrink-0 items-center gap-1.5 font-mono tabular-nums text-[#001021]/80">
                  <Calendar className="h-3.5 w-3.5 text-[#1481BA]" strokeWidth={1.6} />
                  {personalInfo.birthDate}
                </span>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>

        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4"
        >
          {heroMetrics.map((metric, idx) => {
            const Icon = metricIcons[idx] || Clock;
            return (
              <SpotlightCard
                key={metric.value}
                className="rounded-xl border border-[#1481BA]/25 bg-white/88 p-4 shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#1481BA]/60 sm:p-5"
              >
                <div className="flex h-full flex-col justify-between gap-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#1481BA]/25 bg-[#E6F4FB] text-[#1481BA]">
                      <Icon className="h-4 w-4" strokeWidth={1.6} />
                    </span>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#034748]/70 tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <div>
                    <div className="font-mono text-lg font-medium tracking-tight text-[#001021] tabular-nums sm:text-xl">
                      {metric.value}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#034748] sm:text-sm">
                      {metric.label}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
