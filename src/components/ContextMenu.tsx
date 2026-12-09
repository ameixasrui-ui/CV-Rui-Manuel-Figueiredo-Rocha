import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  ArrowUp,
  Briefcase,
  Check,
  FileDown,
  FileText,
  FolderKanban,
  GraduationCap,
  Laptop,
  Mail,
  Phone,
  Printer,
  User,
} from 'lucide-react';
import { personalInfo, projects } from '../data/cvData';
import { copyToClipboard } from '../utils/clipboard';
import { downloadBrandCvPdf } from '../utils/generateBrandCvPdf';

interface MenuPosition {
  x: number;
  y: number;
}

export function ContextMenu() {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState<MenuPosition>({ x: 0, y: 0 });
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  useEffect(() => {
    const clampPosition = (clientX: number, clientY: number) => {
      const menuWidth = 256;
      const menuHeight = 396;
      const padding = 12;
      const x = Math.min(
        Math.max(padding, clientX),
        Math.max(padding, window.innerWidth - menuWidth - padding)
      );
      const y = Math.min(
        Math.max(padding, clientY),
        Math.max(padding, window.innerHeight - menuHeight - padding)
      );
      return { x, y };
    };

    const handleContextMenu = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      e.preventDefault();
      setPosition(clampPosition(e.clientX, e.clientY));
      setVisible(true);
    };

    const handleCustomOpen = () => {
      const centerX = Math.max(16, (window.innerWidth - 256) / 2);
      const centerY = Math.max(24, (window.innerHeight - 396) / 2);
      setPosition({ x: centerX, y: centerY });
      setVisible(true);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setVisible(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
      }
    };

    document.addEventListener('contextmenu', handleContextMenu);
    window.addEventListener('open-portfolio-context-menu', handleCustomOpen);
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu);
      window.removeEventListener('open-portfolio-context-menu', handleCustomOpen);
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const navigateTo = (id: string) => {
    setVisible(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: shouldReduceMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleCopyAction = async (text: string, label: string) => {
    setVisible(false);
    const ok = await copyToClipboard(text);
    showToast(ok ? `${label} copiado.` : `Não foi possível copiar ${label}.`);
  };

  const handleDownloadCv = async () => {
    setVisible(false);
    const res = await downloadBrandCvPdf();
    showToast(
      res.ok
        ? `Transferência iniciada: ${res.filename}`
        : 'Não foi possível gerar o CV em PDF.'
    );
  };

  return (
    <>
      {visible && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Menu de ações rápidas"
          style={{ left: position.x, top: position.y }}
          className="fixed z-50 w-64 rounded-xl border border-[#1481BA]/40 bg-white/96 p-1.5 text-[#001021] shadow-xl backdrop-blur-md"
        >
          <div className="px-2.5 py-1.5 text-[11px] font-medium uppercase tracking-wider text-[#034748]">
            Navegação rápida
          </div>

          <button
            type="button"
            role="menuitem"
            onClick={() => navigateTo('sobre')}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <User className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Sobre mim
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => navigateTo('experiencia')}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <Briefcase className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Experiência Profissional
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => navigateTo('formacao')}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <GraduationCap className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Formação & Certificados
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => navigateTo('competencias')}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <Laptop className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Competências & Línguas
          </button>

          {projects.length > 0 && (
            <button
              type="button"
              role="menuitem"
              onClick={() => navigateTo('projetos')}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
            >
              <FolderKanban className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
              Projetos
            </button>
          )}

          <div className="my-1.5 border-t border-[#1481BA]/18" />

          <div className="px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#034748]">
            Contacto & Documento
          </div>

          {personalInfo.emails[0]?.address && (
            <button
              type="button"
              role="menuitem"
              onClick={() => handleCopyAction(personalInfo.emails[0].address, 'Email principal')}
              className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
            >
              <Mail className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
              Copiar email principal
            </button>
          )}

          <button
            type="button"
            role="menuitem"
            onClick={() => handleCopyAction(personalInfo.phoneRaw, 'Telemóvel')}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <Phone className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Copiar telemóvel
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={handleDownloadCv}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-[#034748] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <FileDown className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Descarregar CV (PDF)
          </button>

          <a
            role="menuitem"
            href={personalInfo.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setVisible(false)}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <FileText className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Abrir CV Original (PDF)
          </a>

          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setVisible(false);
              window.print();
            }}
            className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm text-[#001021] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <Printer className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Imprimir portefólio
          </button>

          <button
            type="button"
            role="menuitem"
            onClick={() => navigateTo('topo')}
            className="mt-1 flex w-full items-center gap-2.5 rounded-lg border-t border-[#1481BA]/18 px-2.5 pt-2.5 pb-1.5 text-left text-sm text-[#034748] transition-colors hover:bg-[#E6F4FB] hover:text-[#1481BA]"
          >
            <ArrowUp className="h-4 w-4 text-[#1481BA]" strokeWidth={1.6} />
            Voltar ao topo
          </button>
        </div>
      )}

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-xl border border-[#11B5E4]/40 bg-[#034748] px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-[#11B5E4]" strokeWidth={1.8} />
          <span>{toastMessage}</span>
        </div>
      )}
    </>
  );
}
