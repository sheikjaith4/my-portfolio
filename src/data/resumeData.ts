import { PORTFOLIO_DATA } from './portfolio';

export type ResumeViewMode = 'concise' | 'complete';

const FEATURED_SLUGS = [
  'photo-studio-management-system',
  'ecommerce-platform',
  'ai-analytics-dashboard',
  'cyber-security-toolkit',
];

export function getResumeData(mode: ResumeViewMode) {
  const resumeVerifiedSkills = PORTFOLIO_DATA.skills
    .filter((s) => s.source === 'RESUME VERIFIED')
    .map((s) => s.name);

  const portfolioAppliedSkills = PORTFOLIO_DATA.skills
    .filter((s) => s.source === 'EXISTING PORTFOLIO')
    .map((s) => s.name);

  const programmingSkills = PORTFOLIO_DATA.skills
    .filter((s) => s.category === 'PROGRAMMING')
    .map((s) => s.name);

  const webSkills = PORTFOLIO_DATA.skills
    .filter((s) => s.category === 'WEB TECHNOLOGIES')
    .map((s) => s.name);

  const vcsSkills = PORTFOLIO_DATA.skills
    .filter((s) => s.category === 'VERSION CONTROL')
    .map((s) => s.name);

  const appliedSkills = PORTFOLIO_DATA.skills
    .filter((s) => s.category === 'APPLIED & EXPLORED')
    .map((s) => s.name);

  const github = PORTFOLIO_DATA.socialLinks.find((s) => s.id === 'github');
  const instagram = PORTFOLIO_DATA.socialLinks.find((s) => s.id === 'instagram');
  const linkedin = PORTFOLIO_DATA.socialLinks.find((s) => s.id === 'linkedin');

  const projects =
    mode === 'concise'
      ? PORTFOLIO_DATA.projects.filter((p) => FEATURED_SLUGS.includes(p.slug))
      : PORTFOLIO_DATA.projects;

  const additionalProjectTitles =
    mode === 'concise'
      ? PORTFOLIO_DATA.projects
          .filter((p) => !FEATURED_SLUGS.includes(p.slug))
          .map((p) => p.title)
      : [];

  return {
    header: {
      name: PORTFOLIO_DATA.brand.name,
      roleLine: PORTFOLIO_DATA.brand.fullIdentity,
      location: PORTFOLIO_DATA.brand.location,
      email: PORTFOLIO_DATA.brand.email,
      phone: PORTFOLIO_DATA.brand.phone,
      githubLabel: 'github.com/sheikjaith4',
      githubUrl: github?.url ?? null,
      instagramHandle: instagram?.handlePlaceholder ?? null,
      instagramUrl: instagram?.url ?? null,
      linkedinId: linkedin?.handlePlaceholder ?? null,
    },
    summary:
      'B.Tech Artificial Intelligence and Data Science undergraduate at PRIST Deemed to be University (Tamil Nadu, India) with software development internship experience at Inforios Software Technologies and practical data analysis and forensic technology training through Deloitte’s job simulation. Focused on Software and Full Stack Web Development using Python, HTML5, CSS3, JavaScript, React, Node.js, Git, and GitHub, alongside cybersecurity fundamentals.',
    skills: {
      programming: programmingSkills,
      web: webSkills,
      versionControl: vcsSkills,
      appliedAndDesign: appliedSkills,
      resumeVerified: resumeVerifiedSkills,
      portfolioApplied: portfolioAppliedSkills,
    },
    experience: PORTFOLIO_DATA.experience,
    projects,
    additionalProjectTitles,
    education: PORTFOLIO_DATA.education,
    certifications: PORTFOLIO_DATA.certifications,
    interests: PORTFOLIO_DATA.interests.map((i) => i.title),
  };
}
