import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  FileDown,
  FileText,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
  Printer,
} from 'lucide-react';
import { contactSectionCopy, personalInfo } from '../data/cvData';
import { copyToClipboard } from '../utils/clipboard';
import { downloadBrandCvPdf } from '../utils/generateBrandCvPdf';
import { RevealBlock, RevealListItem } from './MotionPrimitives';
import { SpotlightCard } from './SpotlightCard';

export function ContactSection() {
  const [copiedValue, setCopiedValue] = useState<string | null>(null);
  const [downloadedCv, setDownloadedCv] = useState(false);
  const [downloadingCv, setDownloadingCv] = useState(false);

  const handleCopy = async (value: string) => {
    const ok = await copyToClipboard(value);
    if (ok) {
      setCopiedValue(value);
      window.setTimeout(() => {
        setCopiedValue((prev) => (prev === value ? null : prev));
      }, 2200);
    }
  };

  const handleDownloadCv = async () => {
    if (downloadingCv) return;
    setDownloadingCv(true);
    const res = await downloadBrandCvPdf();
    setDownloadingCv(false);
    if (res.ok) {
      setDownloadedCv(true);
      window.setTimeout(() => setDownloadedCv(false), 2400);
    }
  };

  const openContextMenuFromButton = () => {
    window.dispatchEvent(new CustomEvent('open-portfolio-context-menu'));
  };

  return (
    <footer
      id="contactos"
      className="bg-gradient-to-b from-[#034748] to-[#023347] py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <RevealBlock className="lg:col-span-5">
            <div className="flex items-center gap-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#11B5E4]">
              <Mail className="h-4 w-4" strokeWidth={1.6} />
              <span>{contactSectionCopy.kicker}</span>
            </div>

            <h2 className="mt-3 font-display text-3xl font-normal tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
              {contactSectionCopy.heading}
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#E6F4FB]/85 sm:text-base">
              {contactSectionCopy.description}
            </p>

            <div className="mt-7 space-y-3.5">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-[#11B5E4]/25 bg-white/8 p-4 backdrop-blur-xs">
                <a
                  href={`tel:${personalInfo.phoneRaw}`}
                  className="flex min-h-[40px] items-center gap-3 text-white transition-colors hover:text-[#11B5E4]"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1481BA]/35 text-[#11B5E4]">
                    <Phone className="h-4 w-4" strokeWidth={1.6} />
                  </span>
                  <span>
                    <span className="block text-[11px] uppercase tracking-wider text-[#E6F4FB]/70">
                      Telemóvel
                    </span>
                    <span className="font-mono text-sm font-medium tabular-nums sm:text-base">
                      {personalInfo.phoneDisplay}
                    </span>
                  </span>
                </a>

                <button
                  type="button"
                  onClick={() => handleCopy(personalInfo.phoneRaw)}
                  aria-label="Copiar número de telefone"
                  className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg border border-white/15 bg-white/10 px-3 text-xs font-medium text-[#E6F4FB] transition-colors hover:border-[#11B5E4] hover:bg-[#1481BA] hover:text-white"
                >
                  {copiedValue === personalInfo.phoneRaw ? (
                    <Check className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.8} />
                  ) : (
                    <Copy className="h-4 w-4" strokeWidth={1.6} />
                  )}
                </button>
              </div>

              <div className="flex items-start gap-3 rounded-xl border border-[#11B5E4]/25 bg-white/8 p-4 backdrop-blur-xs">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1481BA]/35 text-[#11B5E4]">
                  <MapPin className="h-4 w-4" strokeWidth={1.6} />
                </span>
                <div className="text-sm">
                  <span className="block text-[11px] uppercase tracking-wider text-[#E6F4FB]/70">
                    Morada
                  </span>
                  <p className="mt-0.5 text-[#E6F4FB]">{personalInfo.address.street}</p>
                  <p className="text-[#E6F4FB]/80">{personalInfo.address.postalCity}</p>
                </div>
              </div>
            </div>

            <div className="no-print mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadCv}
                disabled={downloadingCv}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#1481BA] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#11B5E4] hover:text-[#001021] disabled:opacity-70"
              >
                {downloadedCv ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={1.8} />
                    CV Transferido
                  </>
                ) : (
                  <>
                    <FileDown className="h-4 w-4" strokeWidth={1.6} />
                    {downloadingCv ? 'A gerar PDF...' : 'Descarregar CV (PDF)'}
                  </>
                )}
              </button>

              <a
                href={personalInfo.pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#11B5E4] hover:bg-white/20"
              >
                <FileText className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.6} />
                CV Original (PDF)
                <ExternalLink className="h-3.5 w-3.5" strokeWidth={1.6} />
              </a>

              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#11B5E4] hover:bg-white/20"
              >
                <Printer className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.6} />
                Imprimir Portefólio
              </button>
            </div>
          </RevealBlock>

          <RevealListItem delay={0.08} className="lg:col-span-7">
            <SpotlightCard className="h-full rounded-2xl border border-[#11B5E4]/30 bg-white/10 p-6 backdrop-blur-xs sm:p-7">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-widest text-[#11B5E4]">
                    Correio Eletrónico
                  </span>
                  <h3 className="mt-0.5 font-display text-2xl font-normal text-white">
                    Endereços Oficiais
                  </h3>
                </div>
                <Mail className="h-5 w-5 text-[#11B5E4]" strokeWidth={1.5} />
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {personalInfo.emails.map((emailItem) => {
                  const isCopied = copiedValue === emailItem.address;
                  return (
                    <div
                      key={emailItem.address}
                      className="flex flex-col justify-between gap-3 rounded-xl border border-white/15 bg-[#001021]/35 p-4 transition-colors hover:border-[#11B5E4]/55"
                    >
                      <div>
                        <span className="text-[11px] font-medium uppercase tracking-wider text-[#11B5E4]">
                          {emailItem.label}
                        </span>
                        <a
                          href={`mailto:${emailItem.address}`}
                          className="mt-1 block break-all text-sm font-medium text-white transition-colors hover:text-[#11B5E4]"
                        >
                          {emailItem.address}
                        </a>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-white/10 pt-2.5">
                        <a
                          href={`mailto:${emailItem.address}`}
                          className="inline-flex min-h-[34px] items-center gap-1.5 text-xs text-[#E6F4FB]/85 hover:text-[#11B5E4]"
                        >
                          <Mail className="h-3.5 w-3.5" strokeWidth={1.6} />
                          Escrever
                        </a>

                        <button
                          type="button"
                          onClick={() => handleCopy(emailItem.address)}
                          className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/8 px-2.5 py-1 text-xs text-[#E6F4FB] transition-colors hover:border-[#11B5E4] hover:bg-[#1481BA]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#11B5E4]" strokeWidth={1.8} />
                              Copiado
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" strokeWidth={1.6} />
                              Copiar
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </SpotlightCard>
          </RevealListItem>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#E6F4FB]/75 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {personalInfo.fullName} · Portefólio Profissional
          </p>

          <button
            type="button"
            onClick={openContextMenuFromButton}
            className="no-print inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/20 bg-white/8 px-3.5 py-1.5 text-xs font-medium text-[#E6F4FB] transition-colors hover:border-[#11B5E4] hover:bg-[#1481BA] hover:text-white"
          >
            <MoreHorizontal className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.6} />
            Menu de ações rápidas
          </button>
        </div>
      </div>
    </footer>
  );
}
