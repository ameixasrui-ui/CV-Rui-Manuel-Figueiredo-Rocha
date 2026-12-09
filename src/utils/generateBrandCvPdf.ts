import { jsPDF } from 'jspdf';
import {
  aboutSectionCopy,
  contactSectionCopy,
  digitalSkills,
  drivingCategories,
  experiences,
  formations,
  heroMetrics,
  languageSkills,
  leadershipAndCivic,
  personalInfo,
  projects,
  projectsSectionCopy,
  type FormationCategory,
} from '../data/cvData';

export const BRAND_CV_FILENAME = 'CV_Rui_Figueiredo.pdf';

// Paleta oficial do site
const COLORS = {
  abyss: [0, 16, 33] as [number, number, number], // #001021
  tealDeep: [3, 71, 72] as [number, number, number], // #034748
  cerulean: [20, 129, 186] as [number, number, number], // #1481BA
  cyanGlow: [17, 181, 228] as [number, number, number], // #11B5E4
  canvasLight: [230, 244, 251] as [number, number, number], // #E6F4FB
  canvasSoft: [215, 236, 247] as [number, number, number], // #D7ECF7
  surfaceTint: [244, 250, 254] as [number, number, number],
  white: [255, 255, 255] as [number, number, number],
  mutedTeal: [42, 92, 98] as [number, number, number],
  borderSoft: [179, 218, 238] as [number, number, number],
};

function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, ' ')
    .trim();
}

function getCategoryLabel(cat: FormationCategory): string {
  switch (cat) {
    case 'funeraria':
      return 'Serviços Funerários';
    case 'gestao-digital':
      return 'Gestão & Digital';
    case 'seguranca-qualidade':
      return 'Segurança & Saúde';
    case 'base':
      return 'Formação Base';
  }
}

function getCategoryBadgeColor(cat: FormationCategory): [number, number, number] {
  switch (cat) {
    case 'funeraria':
      return COLORS.tealDeep;
    case 'gestao-digital':
      return COLORS.cerulean;
    case 'seguranca-qualidade':
      return [11, 93, 135];
    case 'base':
      return [0, 56, 84];
  }
}

async function loadImageAsDataUrl(url: string): Promise<string | null> {
  try {
    if (typeof window === 'undefined' || typeof fetch === 'undefined') {
      return null;
    }
    const response = await fetch(url);
    if (!response.ok) return null;
    const blob = await response.blob();
    return await new Promise<string | null>((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () =>
        resolve(typeof reader.result === 'string' ? reader.result : null);
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(blob);
    });
  } catch {
    return null;
  }
}

export function buildBrandCvPdfDocument(portraitDataUrl?: string | null): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  doc.setProperties({
    title: `${personalInfo.fullName} · Curriculum Vitae`,
    subject: 'Portefólio Profissional e Curriculum Vitae',
    author: personalInfo.fullName,
    creator: 'Portefólio Rui Figueiredo',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // 210mm
  const pageHeight = doc.internal.pageSize.getHeight(); // 297mm
  const marginX = 14;
  const contentWidth = pageWidth - marginX * 2; // 182mm
  const bottomSafeY = pageHeight - 16;

  let cursorY = 0;

  const paintPageCanvas = () => {
    doc.setFillColor(250, 253, 255);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    doc.setFillColor(...COLORS.cerulean);
    doc.rect(0, 0, pageWidth, 1.5, 'F');
  };

  const nextPage = () => {
    doc.addPage();
    paintPageCanvas();
    cursorY = 14;
  };

  const ensureSpace = (neededMm: number) => {
    if (cursorY + neededMm > bottomSafeY) {
      nextPage();
    }
  };

  const drawSectionHeading = (kicker: string, title: string) => {
    ensureSpace(18);
    cursorY += 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.cerulean);
    doc.text(sanitizePdfText(kicker).toUpperCase(), marginX, cursorY);

    cursorY += 5;
    doc.setFont('times', 'normal');
    doc.setFontSize(14.5);
    doc.setTextColor(...COLORS.abyss);
    doc.text(sanitizePdfText(title), marginX, cursorY);

    cursorY += 2.2;
    doc.setDrawColor(...COLORS.cerulean);
    doc.setLineWidth(0.5);
    doc.line(marginX, cursorY, marginX + 26, cursorY);
    doc.setDrawColor(...COLORS.borderSoft);
    doc.setLineWidth(0.25);
    doc.line(marginX + 26, cursorY, pageWidth - marginX, cursorY);

    cursorY += 5.5;
  };

  const measureWrapped = (
    text: string,
    maxWidth: number,
    font: 'helvetica' | 'times' | 'courier',
    style: 'normal' | 'bold' | 'italic',
    size: number
  ): string[] => {
    doc.setFont(font, style);
    doc.setFontSize(size);
    return doc.splitTextToSize(sanitizePdfText(text), maxWidth) as string[];
  };

  // =========================================================================
  // PÁGINA 1 — CABEÇALHO OCEÂNICO, MÉTRICAS, SOBRE MIM & EXPERIÊNCIA ATUAL
  // =========================================================================
  paintPageCanvas();

  const bannerHeight = 54;
  doc.setFillColor(...COLORS.tealDeep);
  doc.rect(0, 0, pageWidth, bannerHeight, 'F');

  doc.setFillColor(...COLORS.cerulean);
  doc.rect(0, bannerHeight - 2.2, pageWidth, 2.2, 'F');
  doc.setFillColor(...COLORS.cyanGlow);
  doc.rect(0, 0, pageWidth, 1.4, 'F');

  // Retrato ou Monograma "RF" à direita
  const photoBoxSize = 33;
  const photoX = pageWidth - marginX - photoBoxSize;
  const photoY = 10;

  doc.setFillColor(...COLORS.white);
  doc.roundedRect(photoX - 1.2, photoY - 1.2, photoBoxSize + 2.4, photoBoxSize + 2.4, 3, 3, 'F');
  doc.setDrawColor(...COLORS.cyanGlow);
  doc.setLineWidth(0.5);
  doc.roundedRect(photoX - 1.2, photoY - 1.2, photoBoxSize + 2.4, photoBoxSize + 2.4, 3, 3, 'S');

  const monogram =
    personalInfo.shortName
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('') || 'RF';

  if (portraitDataUrl) {
    try {
      doc.addImage(portraitDataUrl, 'PNG', photoX, photoY, photoBoxSize, photoBoxSize);
    } catch {
      doc.setFillColor(...COLORS.canvasSoft);
      doc.roundedRect(photoX, photoY, photoBoxSize, photoBoxSize, 2, 2, 'F');
      doc.setFont('times', 'normal');
      doc.setFontSize(18);
      doc.setTextColor(...COLORS.tealDeep);
      doc.text(monogram, photoX + photoBoxSize / 2, photoY + 19, { align: 'center' });
    }
  } else {
    doc.setFillColor(...COLORS.canvasSoft);
    doc.roundedRect(photoX, photoY, photoBoxSize, photoBoxSize, 2, 2, 'F');
    doc.setFont('times', 'normal');
    doc.setFontSize(18);
    doc.setTextColor(...COLORS.tealDeep);
    doc.text(monogram, photoX + photoBoxSize / 2, photoY + 19, { align: 'center' });
  }

  // Texto do cabeçalho à esquerda
  const headerTextWidth = contentWidth - photoBoxSize - 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...COLORS.cyanGlow);
  doc.text(
    sanitizePdfText(personalInfo.kicker || 'PORTEFÓLIO PROFISSIONAL · CURRICULUM VITAE').toUpperCase(),
    marginX,
    11.5
  );

  const nameLines = measureWrapped(personalInfo.fullName, headerTextWidth, 'times', 'normal', 19.5);
  doc.setTextColor(...COLORS.white);
  let headerY = 18.5;
  for (const line of nameLines) {
    doc.text(line, marginX, headerY);
    headerY += 6.5;
  }

  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  doc.setTextColor(...COLORS.canvasLight);
  doc.text(
    sanitizePdfText(personalInfo.profession),
    marginX,
    headerY + 0.5
  );

  const primaryEmail = personalInfo.emails[0]?.address ?? '';
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.2);
  doc.setTextColor(218, 238, 248);
  const contactY = headerY + 6.5;
  doc.text(
    sanitizePdfText(
      `Telemóvel: ${personalInfo.phoneDisplay}${primaryEmail ? `   |   Email: ${primaryEmail}` : ''}`
    ),
    marginX,
    contactY
  );
  doc.text(
    sanitizePdfText(
      `${personalInfo.address.street}, ${personalInfo.address.postalCity}   |   Nascimento: ${personalInfo.birthDate}`
    ),
    marginX,
    contactY + 4.3
  );

  cursorY = bannerHeight + 6.5;

  // Faixa de 4 métricas-chave
  const metricGap = 3.5;
  const metricCardW = (contentWidth - metricGap * 3) / 4;
  const metricCardH = 21.5;

  heroMetrics.forEach((m, idx) => {
    const mx = marginX + idx * (metricCardW + metricGap);
    doc.setFillColor(...COLORS.canvasLight);
    doc.setDrawColor(...COLORS.borderSoft);
    doc.setLineWidth(0.3);
    doc.roundedRect(mx, cursorY, metricCardW, metricCardH, 2.2, 2.2, 'FD');

    doc.setFillColor(...COLORS.cerulean);
    doc.rect(mx + 3, cursorY, metricCardW - 6, 0.9, 'F');

    doc.setFont('courier', 'bold');
    doc.setFontSize(9.6);
    doc.setTextColor(...COLORS.abyss);
    doc.text(sanitizePdfText(m.value), mx + 3.5, cursorY + 6.8);

    const labelLines = measureWrapped(m.label, metricCardW - 7, 'helvetica', 'normal', 7.0);
    doc.setTextColor(...COLORS.tealDeep);
    let ly = cursorY + 11.4;
    for (const line of labelLines.slice(0, 2)) {
      doc.text(line, mx + 3.5, ly);
      ly += 3.4;
    }
  });

  cursorY += metricCardH + 7;

  // Secção Sobre Mim + Cartão Lateral de Ficha Biográfica
  drawSectionHeading(
    aboutSectionCopy.kicker || 'Perfil Pessoal & Cívico',
    aboutSectionCopy.heading || 'Sobre mim'
  );

  const leftColW = 107;
  const rightColW = contentWidth - leftColW - 6; // 69mm
  const rightColX = marginX + leftColW + 6;
  const aboutStartY = cursorY;

  const bioParagraphs = aboutSectionCopy.paragraphs;

  // Pré-calcular altura exata de ambas as colunas
  const measuredBioLines = bioParagraphs.map((para) =>
    measureWrapped(para, leftColW, 'helvetica', 'normal', 8.5)
  );
  let bioTotalH = 1;
  for (const lines of measuredBioLines) {
    bioTotalH += lines.length * 3.85 + 2.2;
  }

  const sideItems = [
    { label: 'Nascimento / Nac.', value: `${personalInfo.birthDate} · ${personalInfo.nationality}` },
    { label: 'Direção', value: leadershipAndCivic.management },
    { label: 'Associativismo', value: leadershipAndCivic.socialPolitical },
    { label: 'Experiência Cívica', value: leadershipAndCivic.other },
  ];

  const measuredSideItems = sideItems.map((item) => ({
    label: item.label,
    lines: measureWrapped(item.value, rightColW - 8, 'helvetica', 'normal', 7.3),
  }));

  const measuredEmails = personalInfo.emails.map((em) =>
    measureWrapped(em.address, rightColW - 8, 'helvetica', 'normal', 7.0)
  );

  let sideRequiredH = 5.5 + 4.5; // cabeçalho interno
  for (const sItem of measuredSideItems) {
    sideRequiredH += 3.3 + sItem.lines.length * 3.2 + 1.4;
  }
  sideRequiredH += 3.8 + 3.5; // separador + label emails
  for (const emLines of measuredEmails) {
    sideRequiredH += emLines.length * 3.2;
  }
  sideRequiredH += 3.2; // folga inferior exata

  const sideBoxHeight = Math.max(bioTotalH - 2, sideRequiredH);

  // Desenhar coluna esquerda
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...COLORS.abyss);
  let bioY = aboutStartY + 1.5;
  for (const pLines of measuredBioLines) {
    for (const line of pLines) {
      doc.text(line, marginX, bioY);
      bioY += 3.85;
    }
    bioY += 2.2;
  }

  // Desenhar cartão lateral direito com altura exatamente garantida
  doc.setFillColor(...COLORS.canvasLight);
  doc.setDrawColor(...COLORS.borderSoft);
  doc.setLineWidth(0.35);
  doc.roundedRect(rightColX, aboutStartY, rightColW, sideBoxHeight, 2.5, 2.5, 'FD');

  let sideY = aboutStartY + 5.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.4);
  doc.setTextColor(...COLORS.cerulean);
  doc.text('FICHA BIOGRÁFICA & LIDERANÇA', rightColX + 4, sideY);

  sideY += 4.5;
  for (const sItem of measuredSideItems) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.1);
    doc.setTextColor(...COLORS.tealDeep);
    doc.text(sanitizePdfText(sItem.label), rightColX + 4, sideY);
    sideY += 3.3;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor(...COLORS.abyss);
    for (const vLine of sItem.lines) {
      doc.text(vLine, rightColX + 4, sideY);
      sideY += 3.2;
    }
    sideY += 1.4;
  }

  doc.setDrawColor(...COLORS.borderSoft);
  doc.line(rightColX + 4, sideY, rightColX + rightColW - 4, sideY);
  sideY += 3.8;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.1);
  doc.setTextColor(...COLORS.tealDeep);
  doc.text('CORREIO ELETRÓNICO', rightColX + 4, sideY);
  sideY += 3.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.0);
  doc.setTextColor(...COLORS.abyss);
  for (const emLines of measuredEmails) {
    for (const eLine of emLines) {
      doc.text(eLine, rightColX + 4, sideY);
      sideY += 3.2;
    }
  }

  cursorY = aboutStartY + Math.max(bioTotalH, sideBoxHeight) + 6;

  // Funções Atuais (2 cartões lado a lado com altura rigorosamente medida)
  drawSectionHeading('Experiência Profissional · Em Exercício', 'Direção e Gestão Atual (2013 - Atual)');

  const currentRoles = experiences.filter((e) => e.current);
  const roleGap = 4.5;
  const roleCardW = (contentWidth - roleGap) / 2; // 88.75mm
  const roleInnerW = roleCardW - 9;

  const measuredCurrentRoles = currentRoles.map((role) => {
    const compLines = measureWrapped(role.company, roleInnerW, 'helvetica', 'bold', 8.1);
    const sumLines = measureWrapped(role.summary, roleInnerW, 'helvetica', 'normal', 7.8);
    const hlGroups = role.highlights.map((hl) =>
      measureWrapped(hl, roleInnerW - 3.5, 'helvetica', 'normal', 7.7)
    );

    // 5 (topo) + 5 (título) + 5.6 (empresa) + comp + 0.8 + sum + 1.4 + highlights + 3.2 (folga inferior)
    let h = 15.6 + compLines.length * 3.6 + 0.8 + sumLines.length * 3.5 + 1.4;
    for (const g of hlGroups) {
      h += g.length * 3.35 + 0.9;
    }
    h += 2.6;
    return { role, compLines, sumLines, hlGroups, h };
  });

  const currentCardsH = Math.max(...measuredCurrentRoles.map((m) => m.h));
  ensureSpace(currentCardsH + 4);

  measuredCurrentRoles.forEach(({ role, compLines, sumLines, hlGroups }, idx) => {
    const rx = marginX + idx * (roleCardW + roleGap);
    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.borderSoft);
    doc.setLineWidth(0.35);
    doc.roundedRect(rx, cursorY, roleCardW, currentCardsH, 2.5, 2.5, 'FD');

    // Cabeçalho suave do cartão (13mm)
    doc.setFillColor(...COLORS.canvasLight);
    doc.roundedRect(rx, cursorY, roleCardW, 13, 2.5, 2.5, 'F');
    doc.rect(rx, cursorY + 8, roleCardW, 5, 'F');

    // Acento vertical cerúleo alinhado com borda arredondada
    doc.setFillColor(...COLORS.cerulean);
    doc.rect(rx, cursorY + 2.5, 1.2, currentCardsH - 5, 'F');

    let ry = cursorY + 4.8;
    doc.setFont('courier', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.cerulean);
    doc.text(sanitizePdfText(`${role.period} · ${role.location}`), rx + 4.5, ry);

    ry += 5;
    doc.setFont('times', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(...COLORS.abyss);
    doc.text(sanitizePdfText(role.role), rx + 4.5, ry);

    ry += 5.8;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.1);
    doc.setTextColor(...COLORS.tealDeep);
    for (const cLine of compLines) {
      doc.text(cLine, rx + 4.5, ry);
      ry += 3.6;
    }

    ry += 0.8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.abyss);
    for (const sLine of sumLines) {
      doc.text(sLine, rx + 4.5, ry);
      ry += 3.5;
    }

    ry += 1.4;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.7);
    for (const g of hlGroups) {
      g.forEach((hLine, hIdx) => {
        if (hIdx === 0) {
          doc.setFillColor(...COLORS.cerulean);
          doc.circle(rx + 5.6, ry - 0.9, 0.7, 'F');
        }
        doc.setTextColor(30, 42, 56);
        doc.text(hLine, rx + 8, ry);
        ry += 3.35;
      });
      ry += 0.9;
    }
  });

  cursorY += currentCardsH + 7;

  // =========================================================================
  // TRAJETÓRIA ANTERIOR (1984 – 2012) EM LINHA TEMPORAL
  // =========================================================================
  drawSectionHeading('Histórico Profissional (1984 - 2012)', 'Trajetória Anterior');

  const pastRoles = experiences.filter((e) => !e.current);
  const timelineCardX = marginX + 8;
  const timelineCardW = contentWidth - 8; // 174mm
  const timelineInnerW = timelineCardW - 8; // 166mm

  pastRoles.forEach((role, roleIdx) => {
    const titleLines = measureWrapped(
      `${role.role} - ${role.company}`,
      timelineInnerW,
      'times',
      'normal',
      11
    );
    const sumLines = measureWrapped(role.summary, timelineInnerW, 'helvetica', 'normal', 8);
    const hlGroups = role.highlights.map((hl) =>
      measureWrapped(hl, timelineInnerW - 3.5, 'helvetica', 'normal', 7.8)
    );

    let boxH = 5 + 4.5 + titleLines.length * 4.2 + 0.5 + sumLines.length * 3.5 + 0.8;
    for (const g of hlGroups) {
      boxH += g.length * 3.4 + 0.7;
    }
    boxH += 2.6;

    ensureSpace(boxH + 4);

    // Linha vertical da timeline (sem ultrapassar o último cartão)
    if (roleIdx < pastRoles.length - 1) {
      doc.setDrawColor(...COLORS.borderSoft);
      doc.setLineWidth(0.5);
      doc.line(marginX + 3, cursorY + 5, marginX + 3, cursorY + boxH + 3.2);
    }

    // Cartão
    doc.setFillColor(...COLORS.surfaceTint);
    doc.setDrawColor(...COLORS.borderSoft);
    doc.setLineWidth(0.3);
    doc.roundedRect(timelineCardX, cursorY, timelineCardW, boxH, 2, 2, 'FD');

    // Ponto azul por cima da linha
    doc.setFillColor(...COLORS.cerulean);
    doc.circle(marginX + 3, cursorY + 5, 1.4, 'F');

    let ry = cursorY + 5;
    doc.setFont('courier', 'bold');
    doc.setFontSize(7.6);
    doc.setTextColor(...COLORS.cerulean);
    doc.text(
      sanitizePdfText(`${role.period} · ${role.sector} · ${role.location}`),
      timelineCardX + 4,
      ry
    );

    ry += 4.5;
    doc.setFont('times', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(...COLORS.abyss);
    for (const tl of titleLines) {
      doc.text(tl, timelineCardX + 4, ry);
      ry += 4.2;
    }

    ry += 0.5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...COLORS.tealDeep);
    for (const sLine of sumLines) {
      doc.text(sLine, timelineCardX + 4, ry);
      ry += 3.5;
    }

    ry += 0.8;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.8);
    for (const g of hlGroups) {
      g.forEach((hLine, hIdx) => {
        if (hIdx === 0) {
          doc.setFillColor(...COLORS.tealDeep);
          doc.circle(timelineCardX + 5.2, ry - 0.9, 0.6, 'F');
        }
        doc.setTextColor(...COLORS.abyss);
        doc.text(hLine, timelineCardX + 7.5, ry);
        ry += 3.4;
      });
      ry += 0.7;
    }

    cursorY += boxH + 3.2;
  });

  // =========================================================================
  // COMPETÊNCIAS DIGITAIS, LÍNGUAS E CARTA DE CONDUÇÃO (BENTO VISUAL)
  // =========================================================================
  drawSectionHeading('Aptidões & Mobilidade', 'Competências, Línguas e Carta de Condução');

  const skillsPerCol = Math.ceil(digitalSkills.length / 2);
  const halfW = (contentWidth - 14) / 2;

  const measureSkillCol = (items: string[]) => {
    const groups = items.map((sk) =>
      measureWrapped(sk, halfW - 5, 'helvetica', 'normal', 8)
    );
    let h = 0;
    for (const g of groups) {
      h += g.length * 3.5 + 1.3;
    }
    return { groups, h };
  };

  const leftSkills = measureSkillCol(digitalSkills.slice(0, skillsPerCol));
  const rightSkills = measureSkillCol(digitalSkills.slice(skillsPerCol));
  const skillsBoxH = 11.5 + Math.max(leftSkills.h, rightSkills.h) + 2.2;

  ensureSpace(skillsBoxH + 5);
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.borderSoft);
  doc.setLineWidth(0.35);
  doc.roundedRect(marginX, cursorY, contentWidth, skillsBoxH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(...COLORS.tealDeep);
  doc.text('COMPETÊNCIAS DIGITAIS E COMUNICAÇÃO', marginX + 4.5, cursorY + 6);

  const renderMeasuredSkills = (
    groups: string[][],
    startX: number,
    startY: number
  ) => {
    let sy = startY;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    for (const lines of groups) {
      lines.forEach((line, idx) => {
        if (idx === 0) {
          doc.setFillColor(...COLORS.cerulean);
          doc.circle(startX + 1.2, sy - 0.9, 0.7, 'F');
        }
        doc.setTextColor(...COLORS.abyss);
        doc.text(line, startX + 3.8, sy);
        sy += 3.5;
      });
      sy += 1.3;
    }
  };

  renderMeasuredSkills(leftSkills.groups, marginX + 4.5, cursorY + 11.5);
  renderMeasuredSkills(rightSkills.groups, marginX + 4.5 + halfW + 5, cursorY + 11.5);

  cursorY += skillsBoxH + 4.5;

  // Cartões lado a lado: Tabela QECR de Línguas (esquerda) + Carta de Condução (direita)
  const langBoxW = 122;
  const drvBoxW = contentWidth - langBoxW - 4.5; // 55.5mm
  const drvBoxX = marginX + langBoxW + 4.5;
  const bottomBentoH = 38.5;

  ensureSpace(bottomBentoH + 6);

  // Cartão Línguas
  doc.setFillColor(...COLORS.white);
  doc.setDrawColor(...COLORS.borderSoft);
  doc.roundedRect(marginX, cursorY, langBoxW, bottomBentoH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.tealDeep);
  doc.text('LÍNGUAS (QUADRO EUROPEU COMUM)', marginX + 4, cursorY + 5.8);

  const tblX = marginX + 4;
  const tblW = langBoxW - 8; // 114mm
  const tblY = cursorY + 9;
  doc.setFillColor(...COLORS.tealDeep);
  doc.rect(tblX, tblY, tblW, 6, 'F');

  const colsX = [
    tblX + 2.5,
    tblX + 26,
    tblX + 44,
    tblX + 61,
    tblX + 79,
    tblX + 97,
  ];
  const headers = ['Língua', 'C. Oral', 'Leitura', 'Int. Oral', 'Prod. Oral', 'Escrita'];
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(...COLORS.white);
  headers.forEach((h, i) => {
    doc.text(h, colsX[i], tblY + 4.1);
  });

  languageSkills.forEach((lang, rIdx) => {
    const rowY = tblY + 6 + rIdx * 6.5;
    if (rIdx % 2 === 1) {
      doc.setFillColor(...COLORS.canvasLight);
      doc.rect(tblX, rowY, tblW, 6.5, 'F');
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.abyss);
    doc.text(lang.language, colsX[0], rowY + 4.4);

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.3);
    doc.setTextColor(...COLORS.tealDeep);
    doc.text(lang.listening, colsX[1], rowY + 4.4);
    doc.text(lang.reading, colsX[2], rowY + 4.4);
    doc.text(lang.spokenInteraction, colsX[3], rowY + 4.4);
    doc.text(lang.spokenProduction, colsX[4], rowY + 4.4);
    doc.text(lang.writing, colsX[5], rowY + 4.4);
  });

  // Cartão Carta de Condução (com blocos simetricamente distribuídos com 4mm de margem em ambos os lados)
  doc.setFillColor(...COLORS.canvasLight);
  doc.setDrawColor(...COLORS.borderSoft);
  doc.roundedRect(drvBoxX, cursorY, drvBoxW, bottomBentoH, 2.5, 2.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(...COLORS.tealDeep);
  doc.text('CARTA DE CONDUÇÃO', drvBoxX + 4, cursorY + 5.8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.1);
  doc.setTextColor(...COLORS.abyss);
  doc.text('7 categorias ativas:', drvBoxX + 4, cursorY + 10.6);

  const tileGap = 2.0;
  const tileW = (drvBoxW - 8 - tileGap * 3) / 4; // 10.375mm — simetria exata 4mm esq / 4mm dir
  const tileH = 8.8;
  drivingCategories.forEach((cat, idx) => {
    const col = idx % 4;
    const row = Math.floor(idx / 4);
    const tx = drvBoxX + 4 + col * (tileW + tileGap);
    const ty = cursorY + 14.5 + row * (tileH + tileGap);

    doc.setFillColor(...COLORS.white);
    doc.setDrawColor(...COLORS.cerulean);
    doc.setLineWidth(0.35);
    doc.roundedRect(tx, ty, tileW, tileH, 1.5, 1.5, 'FD');

    doc.setFont('courier', 'bold');
    doc.setFontSize(7.8);
    doc.setTextColor(...COLORS.abyss);
    doc.text(cat, tx + tileW / 2, ty + 5.5, { align: 'center' });
  });

  cursorY += bottomBentoH + 7;

  // =========================================================================
  // EDUCAÇÃO E FORMAÇÃO (31 REGISTOS COM DESTAQUES + CATÁLOGO 2 COLUNAS)
  // =========================================================================
  drawSectionHeading('Educação e Formação · 31 Certificações', 'Qualificações de Referência');

  const featured = formations.filter((f) => f.featured);
  const featGap = 4;
  const featW = (contentWidth - featGap) / 2;

  for (let i = 0; i < featured.length; i += 2) {
    const pair = featured.slice(i, i + 2);
    const pairMeta = pair.map((item) => {
      const tLines = measureWrapped(item.title, featW - 8, 'times', 'normal', 10.2);
      const iLines = measureWrapped(item.institution, featW - 8, 'helvetica', 'normal', 7.2);
      const h = 9.5 + tLines.length * 4 + 0.5 + iLines.length * 3.3 + 2.8;
      return { item, tLines, iLines, h };
    });
    const rowH = Math.max(...pairMeta.map((p) => p.h));
    ensureSpace(rowH + 4);

    pairMeta.forEach(({ item, tLines, iLines }, pIdx) => {
      const fx = marginX + pIdx * (featW + featGap);
      doc.setFillColor(...COLORS.canvasLight);
      doc.setDrawColor(...COLORS.cerulean);
      doc.setLineWidth(0.35);
      doc.roundedRect(fx, cursorY, featW, rowH, 2.2, 2.2, 'FD');

      let fy = cursorY + 5;
      doc.setFont('courier', 'bold');
      doc.setFontSize(7.4);
      doc.setTextColor(...COLORS.cerulean);
      const meta = [item.year, item.level, item.hours].filter(Boolean).join(' · ');
      doc.text(sanitizePdfText(meta), fx + 4, fy);

      fy += 4.5;
      doc.setFont('times', 'normal');
      doc.setFontSize(10.2);
      doc.setTextColor(...COLORS.abyss);
      for (const tl of tLines) {
        doc.text(tl, fx + 4, fy);
        fy += 4;
      }

      fy += 0.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLORS.tealDeep);
      for (const il of iLines) {
        doc.text(il, fx + 4, fy);
        fy += 3.3;
      }
    });

    cursorY += rowH + 3.5;
  }

  cursorY += 3;
  drawSectionHeading('Catálogo Completo (1987 - 2021)', 'Todas as Ações de Formação e UFCD');

  const catGap = 3.5;
  const catCardW = (contentWidth - catGap) / 2;

  for (let i = 0; i < formations.length; i += 2) {
    const pair = formations.slice(i, i + 2);
    const pairMeta = pair.map((form) => {
      const titleLines = measureWrapped(form.title, catCardW - 7, 'helvetica', 'bold', 7.6);
      const instLines = measureWrapped(form.institution, catCardW - 7, 'helvetica', 'normal', 6.7);
      const modLines =
        form.modules && form.modules.length > 0
          ? measureWrapped(
              `Módulos (${form.modules.length}): ${form.modules.join(' · ')}`,
              catCardW - 7,
              'helvetica',
              'normal',
              6.3
            )
          : [];
      const h =
        3.8 +
        3.6 +
        titleLines.length * 3.25 +
        instLines.length * 2.75 +
        (modLines.length > 0 ? 0.6 + modLines.length * 2.65 : 0) +
        2.0;
      return { form, titleLines, instLines, modLines, h };
    });

    const rowH = Math.max(...pairMeta.map((p) => p.h));
    ensureSpace(rowH + 2.2);

    pairMeta.forEach(({ form, titleLines, instLines, modLines }, colIdx) => {
      const cx = marginX + colIdx * (catCardW + catGap);
      doc.setFillColor(...COLORS.white);
      doc.setDrawColor(...COLORS.borderSoft);
      doc.setLineWidth(0.25);
      doc.roundedRect(cx, cursorY, catCardW, rowH, 1.8, 1.8, 'FD');

      const badgeColor = getCategoryBadgeColor(form.category);
      const catLabel = getCategoryLabel(form.category);

      let fy = cursorY + 3.8;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(6.2);
      doc.setTextColor(...badgeColor);
      doc.text(sanitizePdfText(catLabel).toUpperCase(), cx + 3.5, fy);

      const rightMeta = [form.year, form.level, form.hours].filter(Boolean).join(' · ');
      doc.setFont('courier', 'bold');
      doc.setFontSize(6.7);
      doc.setTextColor(...COLORS.cerulean);
      doc.text(sanitizePdfText(rightMeta), cx + catCardW - 3.5, fy, { align: 'right' });

      fy += 3.6;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.6);
      doc.setTextColor(...COLORS.abyss);
      for (const tl of titleLines) {
        doc.text(tl, cx + 3.5, fy);
        fy += 3.25;
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(6.7);
      doc.setTextColor(...COLORS.mutedTeal);
      for (const il of instLines) {
        doc.text(il, cx + 3.5, fy);
        fy += 2.75;
      }

      if (modLines.length > 0) {
        fy += 0.6;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.3);
        doc.setTextColor(45, 65, 82);
        for (const ml of modLines) {
          doc.text(ml, cx + 3.5, fy);
          fy += 2.65;
        }
      }
    });

    cursorY += rowH + 1.8;
  }

  if (projects.length > 0) {
    cursorY += 3;
    drawSectionHeading(
      projectsSectionCopy.kicker || 'Portefólio',
      projectsSectionCopy.heading || 'Projetos'
    );

    for (const proj of projects) {
      const pTitleLines = measureWrapped(proj.title, contentWidth - 8, 'times', 'normal', 10.5);
      const pSumLines = measureWrapped(proj.summary, contentWidth - 8, 'helvetica', 'normal', 7.8);
      const pH = 9.5 + pTitleLines.length * 4 + pSumLines.length * 3.4 + 3;
      ensureSpace(pH + 3);

      doc.setFillColor(...COLORS.surfaceTint);
      doc.setDrawColor(...COLORS.borderSoft);
      doc.setLineWidth(0.3);
      doc.roundedRect(marginX, cursorY, contentWidth, pH, 2, 2, 'FD');

      let py = cursorY + 4.8;
      doc.setFont('courier', 'bold');
      doc.setFontSize(7.2);
      doc.setTextColor(...COLORS.cerulean);
      const pMeta = [proj.category, proj.year].filter(Boolean).join(' · ');
      if (pMeta) {
        doc.text(sanitizePdfText(pMeta), marginX + 4, py);
      }

      py += 4.2;
      doc.setFont('times', 'normal');
      doc.setFontSize(10.5);
      doc.setTextColor(...COLORS.abyss);
      for (const tl of pTitleLines) {
        doc.text(tl, marginX + 4, py);
        py += 4;
      }

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.8);
      doc.setTextColor(...COLORS.tealDeep);
      for (const sl of pSumLines) {
        doc.text(sl, marginX + 4, py);
        py += 3.4;
      }

      cursorY += pH + 2.5;
    }
  }

  // Cartão final de Contactos Diretos (espelhando o rodapé do site, com wrapping garantido)
  const contactLine1 = measureWrapped(
    `Telemóvel: ${personalInfo.phoneDisplay}   |   Morada: ${personalInfo.address.street}, ${personalInfo.address.postalCity}`,
    contentWidth - 10,
    'helvetica',
    'normal',
    7.8
  );
  const contactLine2 = measureWrapped(
    `Emails: ${personalInfo.emails.map((e) => e.address).join(' · ')}`,
    contentWidth - 10,
    'helvetica',
    'normal',
    7.6
  );
  const contactCardH =
    11.5 + contactLine1.length * 3.8 + contactLine2.length * 3.8 + 2.5;

  ensureSpace(contactCardH + 4);
  cursorY += 2;
  doc.setFillColor(...COLORS.tealDeep);
  doc.roundedRect(marginX, cursorY, contentWidth, contactCardH, 2.5, 2.5, 'F');
  doc.setFillColor(...COLORS.cyanGlow);
  doc.rect(marginX + 3, cursorY, contentWidth - 6, 0.9, 'F');

  let cY = cursorY + 7;
  doc.setFont('times', 'normal');
  doc.setFontSize(12);
  doc.setTextColor(...COLORS.white);
  doc.text(sanitizePdfText(contactSectionCopy.heading || 'Contactos Diretos'), marginX + 5, cY);

  cY += 5.2;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(...COLORS.canvasLight);
  for (const cl of contactLine1) {
    doc.text(cl, marginX + 5, cY);
    cY += 3.8;
  }

  doc.setFontSize(7.6);
  for (const cl of contactLine2) {
    doc.text(cl, marginX + 5, cY);
    cY += 3.8;
  }

  // Rodapé consistente em todas as páginas
  const totalPages = doc.getNumberOfPages();
  for (let page = 1; page <= totalPages; page++) {
    doc.setPage(page);
    const footerY = pageHeight - 9.5;
    doc.setDrawColor(...COLORS.borderSoft);
    doc.setLineWidth(0.3);
    doc.line(marginX, footerY - 3, pageWidth - marginX, footerY - 3);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.mutedTeal);
    doc.text(
      sanitizePdfText(`${personalInfo.fullName} · Portefólio Profissional`),
      marginX,
      footerY
    );

    doc.setFont('courier', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...COLORS.cerulean);
    doc.text(`Página ${page} de ${totalPages}`, pageWidth - marginX, footerY, {
      align: 'right',
    });
  }

  return doc;
}

export async function downloadBrandCvPdf(): Promise<{ ok: boolean; filename: string }> {
  try {
    const portraitDataUrl = await loadImageAsDataUrl(personalInfo.portraitUrl);
    const doc = buildBrandCvPdfDocument(portraitDataUrl);
    const arrayBuffer = doc.output('arraybuffer');
    const blob = new Blob([arrayBuffer], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = BRAND_CV_FILENAME;
    anchor.rel = 'noopener noreferrer';
    anchor.style.display = 'none';

    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);

    window.setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 60000);

    return { ok: true, filename: BRAND_CV_FILENAME };
  } catch {
    try {
      const doc = buildBrandCvPdfDocument(null);
      doc.save(BRAND_CV_FILENAME);
      return { ok: true, filename: BRAND_CV_FILENAME };
    } catch {
      return { ok: false, filename: BRAND_CV_FILENAME };
    }
  }
}
