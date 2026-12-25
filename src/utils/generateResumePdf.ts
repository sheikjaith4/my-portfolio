import { jsPDF } from 'jspdf';
import { getResumeData, ResumeViewMode } from '../data/resumeData';

/**
 * Generates an ATS-parseable, true vector-text A4 PDF (210mm x 297mm)
 * strictly from verified portfolio data.
 */
export function buildResumePdfDocument(mode: ResumeViewMode): jsPDF {
  const data = getResumeData(mode);
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 14;
  const marginTop = 14;
  const marginBottom = 14;
  const contentWidth = pageWidth - marginX * 2;
  let y = marginTop;

  const normalizeText = (text: string) =>
    text
      .replace(/\u2014/g, '-')
      .replace(/\u2013/g, '-')
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u201C\u201D]/g, '"');

  const ensureSpace = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - marginBottom) {
      doc.addPage();
      y = marginTop;
    }
  };

  const drawSectionHeading = (title: string) => {
    ensureSpace(12);
    y += 2.5;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(17, 17, 17);
    doc.text(title, marginX, y);
    y += 1.5;
    doc.setDrawColor(210, 210, 210);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.5;
  };

  const drawWrappedParagraph = (
    text: string,
    options?: { fontSize?: number; color?: [number, number, number]; indent?: number; lineGap?: number }
  ) => {
    const fontSize = options?.fontSize ?? 9.2;
    const color = options?.color ?? [45, 45, 45];
    const indent = options?.indent ?? 0;
    const lineGap = options?.lineGap ?? 4.1;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);

    const wrapped = doc.splitTextToSize(normalizeText(text), contentWidth - indent) as string[];
    for (const line of wrapped) {
      ensureSpace(lineGap + 1);
      doc.text(line, marginX + indent, y);
      y += lineGap;
    }
  };

  // --- HEADER ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19);
  doc.setTextColor(10, 10, 10);
  doc.text(data.header.name, marginX, y);
  y += 5.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(220, 68, 16);
  doc.text(normalizeText(data.header.roleLine), marginX, y);
  y += 4.8;

  // Contact metadata line (ATS-clean plain text + clickable links)
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(65, 65, 65);
  const contactPrefix = `${data.header.location}  |  ${data.header.phone}  |  `;
  doc.text(contactPrefix, marginX, y);
  let cursorX = marginX + doc.getTextWidth(contactPrefix);

  doc.setTextColor(25, 75, 160);
  doc.textWithLink(data.header.email, cursorX, y, {
    url: `mailto:${data.header.email}`,
  });
  cursorX += doc.getTextWidth(data.header.email);

  if (data.header.githubUrl) {
    doc.setTextColor(65, 65, 65);
    const sep = '  |  ';
    doc.text(sep, cursorX, y);
    cursorX += doc.getTextWidth(sep);

    doc.setTextColor(25, 75, 160);
    doc.textWithLink(data.header.githubLabel, cursorX, y, {
      url: data.header.githubUrl,
    });
  }
  y += 3.5;

  doc.setDrawColor(20, 20, 20);
  doc.setLineWidth(0.5);
  doc.line(marginX, y, pageWidth - marginX, y);
  y += 3.5;

  // --- PROFESSIONAL SUMMARY ---
  drawSectionHeading('PROFESSIONAL SUMMARY');
  drawWrappedParagraph(data.summary);

  // --- TECHNICAL SKILLS ---
  drawSectionHeading('TECHNICAL SKILLS');
  const skillRows: Array<[string, string]> = [
    ['Programming:', data.skills.programming.join(', ')],
    ['Web & Full Stack:', [...data.skills.web, ...data.skills.appliedAndDesign].join(', ')],
    ['Version Control:', data.skills.versionControl.join(', ')],
    ['Areas of Interest:', data.interests.join(', ')],
  ];

  for (const [label, value] of skillRows) {
    ensureSpace(5);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(20, 20, 20);
    doc.text(label, marginX, y);

    const labelWidth = doc.getTextWidth(label) + 2;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(45, 45, 45);
    const wrapped = doc.splitTextToSize(normalizeText(value), contentWidth - labelWidth) as string[];
    wrapped.forEach((line, idx) => {
      if (idx > 0) {
        y += 4.1;
        ensureSpace(4.5);
      }
      doc.text(line, marginX + labelWidth, y);
    });
    y += 4.5;
  }

  // --- EXPERIENCE & JOB SIMULATIONS ---
  drawSectionHeading('EXPERIENCE & SIMULATIONS');
  for (const exp of data.experience) {
    ensureSpace(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 15, 15);
    doc.text(normalizeText(`${exp.role} - ${exp.organization}`), marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(90, 90, 90);
    const rightMeta = normalizeText(exp.period);
    doc.text(rightMeta, pageWidth - marginX - doc.getTextWidth(rightMeta), y);
    y += 4;

    doc.setFontSize(8.4);
    doc.setTextColor(100, 100, 100);
    doc.text(normalizeText(`${exp.locationOrPlatform} | ${exp.referenceOrCode}`), marginX, y);
    y += 4.1;

    drawWrappedParagraph(`- ${exp.summary}`, { fontSize: 8.9, indent: 2, lineGap: 3.9 });
    y += 1.5;
  }

  // --- PROJECTS ---
  drawSectionHeading(mode === 'concise' ? 'SELECTED PROJECTS' : 'PROJECTS');
  for (const proj of data.projects) {
    ensureSpace(15);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.3);
    doc.setTextColor(15, 15, 15);
    const titleStr = normalizeText(proj.title);
    doc.text(titleStr, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.2);
    doc.setTextColor(95, 95, 95);
    const stackText = normalizeText(`[${proj.technologies.join(' · ')}]`);
    const maxTitleW = contentWidth - doc.getTextWidth(stackText) - 4;
    if (doc.getTextWidth(titleStr) < maxTitleW) {
      doc.text(stackText, pageWidth - marginX - doc.getTextWidth(stackText), y);
    } else {
      y += 3.8;
      doc.text(stackText, marginX, y);
    }
    y += 4;

    drawWrappedParagraph(`- ${proj.shortSummary}`, { fontSize: 8.7, indent: 2, lineGap: 3.8 });

    if (proj.githubUrl || proj.liveUrl) {
      ensureSpace(4.5);
      let linkX = marginX + 2;
      doc.setFontSize(8.2);
      if (proj.githubUrl) {
        doc.setTextColor(25, 75, 160);
        const ghLabel = `GitHub: ${proj.githubUrl}`;
        doc.textWithLink(ghLabel, linkX, y, { url: proj.githubUrl });
        linkX += doc.getTextWidth(ghLabel) + 4;
      }
      if (proj.liveUrl) {
        doc.setTextColor(25, 75, 160);
        const liveLabel = `Live: ${proj.liveUrl}`;
        doc.textWithLink(liveLabel, linkX, y, { url: proj.liveUrl });
      }
      y += 4;
    }
    y += 1.2;
  }

  if (data.additionalProjectTitles.length > 0) {
    ensureSpace(8);
    drawWrappedParagraph(
      `Additional Portfolio Projects: ${data.additionalProjectTitles.join(' | ')}`,
      { fontSize: 8.5, color: [60, 60, 60], lineGap: 3.8 }
    );
    y += 1;
  }

  // --- EDUCATION ---
  ensureSpace(28);
  drawSectionHeading('EDUCATION');
  for (const edu of data.education) {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.4);
    doc.setTextColor(15, 15, 15);
    doc.text(normalizeText(`${edu.degree} - ${edu.field}`), marginX, y);

    if (edu.highlight) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.5);
      doc.setTextColor(65, 65, 65);
      const hl = normalizeText(edu.highlight);
      doc.text(hl, pageWidth - marginX - doc.getTextWidth(hl), y);
    }
    y += 4;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(70, 70, 70);
    doc.text(normalizeText(edu.institution), marginX, y);
    y += 4.8;
  }

  // --- CERTIFICATIONS ---
  drawSectionHeading('CERTIFICATIONS');
  for (const cert of data.certifications) {
    ensureSpace(6);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.9);
    doc.setTextColor(20, 20, 20);
    const leftText = normalizeText(`${cert.title} - ${cert.issuer} (${cert.duration})`);
    doc.text(leftText, marginX, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.4);
    doc.setTextColor(90, 90, 90);
    const rightDate = normalizeText(cert.date);
    doc.text(rightDate, pageWidth - marginX - doc.getTextWidth(rightDate), y);
    y += 4.4;
  }

  return doc;
}

export function downloadResumePdf(mode: ResumeViewMode): string {
  const filename =
    mode === 'concise'
      ? 'Sheik_Jaith_Resume_A4.pdf'
      : 'Sheik_Jaith_Complete_Resume_A4.pdf';
  const doc = buildResumePdfDocument(mode);
  doc.save(filename);
  return filename;
}
