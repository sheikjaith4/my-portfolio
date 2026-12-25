import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, Download, ExternalLink, FileText, Printer } from 'lucide-react';
import { getResumeData, ResumeViewMode } from '../data/resumeData';
import { downloadResumePdf } from '../utils/generateResumePdf';

interface ResumePageProps {
  onBack: () => void;
  onToast: (msg: string) => void;
}

export const ResumePage: React.FC<ResumePageProps> = ({ onBack, onToast }) => {
  const [mode, setMode] = useState<ResumeViewMode>('concise');
  const [downloading, setDownloading] = useState(false);

  const data = getResumeData(mode);

  const handleDownloadPdf = () => {
    setDownloading(true);
    try {
      const filename = downloadResumePdf(mode);
      onToast(`Downloaded ${filename} (A4 ATS PDF)`);
    } catch (err) {
      console.error('Failed to generate resume PDF:', err);
      onToast('Could not generate PDF — try Print / Save as PDF.');
    } finally {
      window.setTimeout(() => setDownloading(false), 350);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-20 print:bg-white print:text-black print:pt-0 print:pb-0">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 print:max-w-none print:px-0">
        {/* Top Editorial Action Bar (hidden when printing) */}
        <div className="print:hidden mb-8 flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              data-cursor="BACK"
              className="inline-flex items-center gap-2.5 border border-white/15 bg-[#0A0A0A] px-4 py-2.5 font-display text-xs tracking-[0.18em] uppercase text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
            >
              <ArrowLeft className="w-4 h-4 text-[#FF5A1F]" />
              <span>BACK TO PORTFOLIO</span>
            </button>

            <div className="inline-flex items-center gap-2 text-[11px] font-display tracking-[0.22em] uppercase text-[#999999]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#FF5A1F]" />
              <span>A4 (210 × 297 MM) · ATS SINGLE-COLUMN · LIVE PORTFOLIO DATA</span>
            </div>
          </div>

          {/* Controls Toolbar */}
          <div className="hairline-card p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-2 text-xs font-display tracking-[0.18em] uppercase text-[#FF5A1F] mr-1">
                <FileText className="w-4 h-4" />
                <span>RESUME FORMAT:</span>
              </div>

              <div className="inline-flex border border-white/15 bg-[#050505] p-1">
                <button
                  type="button"
                  onClick={() => setMode('concise')}
                  className={`px-3.5 py-1.5 font-display text-[11px] tracking-[0.16em] uppercase transition-colors ${
                    mode === 'concise'
                      ? 'bg-[#FF5A1F] text-[#050505] font-bold'
                      : 'text-[#999999] hover:text-white'
                  }`}
                >
                  CONCISE ATS (FEATURED)
                </button>
                <button
                  type="button"
                  onClick={() => setMode('complete')}
                  className={`px-3.5 py-1.5 font-display text-[11px] tracking-[0.16em] uppercase transition-colors ${
                    mode === 'complete'
                      ? 'bg-[#FF5A1F] text-[#050505] font-bold'
                      : 'text-[#999999] hover:text-white'
                  }`}
                >
                  COMPLETE (ALL 11 PROJECTS)
                </button>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handlePrint}
                data-cursor="PRINT"
                className="inline-flex items-center gap-2 border border-white/20 bg-[#050505] px-4 py-2.5 font-display text-xs tracking-[0.16em] uppercase text-white hover:border-[#FF5A1F] hover:text-[#FF5A1F] transition-colors"
              >
                <Printer className="w-4 h-4 text-[#FF5A1F]" />
                <span>PRINT A4</span>
              </button>

              <button
                type="button"
                onClick={handleDownloadPdf}
                disabled={downloading}
                data-cursor="PDF"
                className="inline-flex items-center gap-2.5 bg-[#FF5A1F] px-5 py-2.5 font-display text-xs font-bold tracking-[0.16em] uppercase text-[#050505] hover:bg-white transition-colors disabled:opacity-60"
              >
                <Download className="w-4 h-4" />
                <span>{downloading ? 'GENERATING PDF...' : 'DOWNLOAD RESUME PDF'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Crisp A4 ATS Resume Paper Sheet */}
        <article
          id="ats-resume-sheet"
          aria-label="ATS-friendly Resume of Sheik Jaith"
          className="mx-auto w-full max-w-[210mm] min-h-[297mm] bg-white text-[#111111] shadow-[0_30px_90px_rgba(0,0,0,0.75)] border border-white/15 px-6 py-8 sm:px-[14mm] sm:py-[14mm] print:shadow-none print:border-0 print:max-w-none print:min-h-0 print:px-0 print:py-0 font-sans"
        >
          {/* Resume Header */}
          <header className="border-b-2 border-[#111111] pb-3.5 mb-4">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
              <h1 className="font-display text-2xl sm:text-[26px] font-bold tracking-tight text-[#0A0A0A] uppercase">
                {data.header.name}
              </h1>
              <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#C94110]">
                Software &amp; Full Stack Developer Applicant
              </span>
            </div>

            <p className="text-xs sm:text-[13px] font-medium text-[#333333] mt-0.5">
              {data.header.roleLine}
            </p>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11.5px] text-[#333333]">
              <span>{data.header.location}</span>
              <span className="text-[#999999]">|</span>
              <a
                href={`tel:${data.header.phone.replace(/\s+/g, '')}`}
                className="hover:underline text-[#111111]"
              >
                {data.header.phone}
              </a>
              <span className="text-[#999999]">|</span>
              <a
                href={`mailto:${data.header.email}`}
                className="text-[#1D4ED8] hover:underline font-medium"
              >
                {data.header.email}
              </a>
              {data.header.githubUrl && (
                <>
                  <span className="text-[#999999]">|</span>
                  <a
                    href={data.header.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D4ED8] hover:underline font-medium"
                  >
                    {data.header.githubLabel}
                  </a>
                </>
              )}
              {data.header.instagramUrl && data.header.instagramHandle && (
                <>
                  <span className="text-[#999999]">|</span>
                  <a
                    href={data.header.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#1D4ED8] hover:underline"
                  >
                    Instagram: {data.header.instagramHandle}
                  </a>
                </>
              )}
              {data.header.linkedinId && (
                <>
                  <span className="text-[#999999]">|</span>
                  <span>LinkedIn ID: {data.header.linkedinId}</span>
                </>
              )}
            </div>
          </header>

          {/* Professional Summary */}
          <section className="mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[#111111] border-b border-[#D4D4D4] pb-1 mb-2">
              Professional Summary
            </h2>
            <p className="text-[12px] leading-[1.52] text-[#222222]">{data.summary}</p>
          </section>

          {/* Technical Skills */}
          <section className="mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[#111111] border-b border-[#D4D4D4] pb-1 mb-2">
              Technical Skills
            </h2>
            <div className="space-y-1 text-[12px] leading-[1.45] text-[#222222]">
              <p>
                <strong className="text-[#0A0A0A]">Programming:</strong>{' '}
                {data.skills.programming.join(', ')}
              </p>
              <p>
                <strong className="text-[#0A0A0A]">Web &amp; Full Stack Technologies:</strong>{' '}
                {[...data.skills.web, ...data.skills.appliedAndDesign].join(', ')}
              </p>
              <p>
                <strong className="text-[#0A0A0A]">Version Control:</strong>{' '}
                {data.skills.versionControl.join(', ')}
              </p>
              <p>
                <strong className="text-[#0A0A0A]">Areas of Focus:</strong>{' '}
                {data.interests.join(', ')}
              </p>
            </div>
          </section>

          {/* Experience & Job Simulations */}
          <section className="mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[#111111] border-b border-[#D4D4D4] pb-1 mb-2">
              Experience &amp; Job Simulations
            </h2>
            <div className="space-y-3">
              {data.experience.map((exp) => (
                <div key={exp.index} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5">
                    <h3 className="text-[12.5px] font-bold text-[#0A0A0A]">
                      {exp.role} — <span className="font-semibold">{exp.organization}</span>
                    </h3>
                    <span className="text-[11px] font-medium text-[#525252] shrink-0">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#555555]">
                    {exp.locationOrPlatform} | {exp.referenceOrCode}
                  </p>
                  <ul className="mt-1 list-disc pl-4 space-y-0.5 text-[11.8px] leading-[1.45] text-[#222222]">
                    <li>{exp.summary}</li>
                    <li>{exp.highlights.join(' · ')}</li>
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Projects */}
          <section className="mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[#111111] border-b border-[#D4D4D4] pb-1 mb-2">
              {mode === 'concise' ? 'Selected Projects' : 'Projects'}
            </h2>
            <div className="space-y-2.5">
              {data.projects.map((proj) => (
                <div key={proj.slug} className="break-inside-avoid">
                  <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                    <h3 className="text-[12.2px] font-bold text-[#0A0A0A]">{proj.title}</h3>
                    <span className="text-[10.8px] font-medium text-[#525252]">
                      {proj.technologies.join(' · ')}
                    </span>
                  </div>
                  <p className="text-[11.7px] leading-[1.45] text-[#262626] mt-0.5">
                    {proj.shortSummary}
                  </p>
                  {(proj.githubUrl || proj.liveUrl) && (
                    <div className="mt-0.5 flex flex-wrap gap-4 text-[11px]">
                      {proj.githubUrl && (
                        <a
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline"
                        >
                          <span>GitHub: {proj.githubUrl}</span>
                          <ExternalLink className="w-2.5 h-2.5 print:hidden" />
                        </a>
                      )}
                      {proj.liveUrl && (
                        <a
                          href={proj.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#1D4ED8] hover:underline"
                        >
                          <span>Live: {proj.liveUrl}</span>
                          <ExternalLink className="w-2.5 h-2.5 print:hidden" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {data.additionalProjectTitles.length > 0 && (
              <p className="mt-2.5 pt-2 border-t border-[#EAEAEA] text-[11.2px] text-[#333333] leading-[1.45]">
                <strong className="text-[#0A0A0A]">Additional Portfolio Projects:</strong>{' '}
                {data.additionalProjectTitles.join(' · ')}
              </p>
            )}
          </section>

          {/* Education */}
          <section className="mb-4">
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[#111111] border-b border-[#D4D4D4] pb-1 mb-2">
              Education
            </h2>
            <div className="space-y-2">
              {data.education.map((edu) => (
                <div
                  key={edu.index}
                  className="break-inside-avoid flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5"
                >
                  <div>
                    <h3 className="text-[12.2px] font-bold text-[#0A0A0A]">
                      {edu.degree} — {edu.field}
                    </h3>
                    <p className="text-[11.5px] text-[#404040]">{edu.institution}</p>
                  </div>
                  {edu.highlight && (
                    <span className="text-[11px] font-semibold text-[#222222] shrink-0">
                      {edu.highlight}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Certifications */}
          <section>
            <h2 className="text-xs font-bold tracking-[0.12em] uppercase text-[#111111] border-b border-[#D4D4D4] pb-1 mb-2">
              Certifications &amp; Workshops
            </h2>
            <ul className="space-y-1 text-[11.7px] text-[#222222]">
              {data.certifications.map((cert) => (
                <li
                  key={cert.index}
                  className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5"
                >
                  <span>
                    <strong className="text-[#0A0A0A]">{cert.title}</strong> — {cert.issuer} (
                    {cert.duration})
                  </span>
                  <span className="text-[11px] text-[#525252] shrink-0">{cert.date}</span>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </div>
  );
};
