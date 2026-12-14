export interface SkillItem {
  name: string;
  category: 'PROGRAMMING' | 'WEB TECHNOLOGIES' | 'VERSION CONTROL' | 'APPLIED & EXPLORED';
  source: 'RESUME VERIFIED' | 'EXISTING PORTFOLIO';
  code: string;
  focus: string;
}

export interface InterestItem {
  index: string;
  title: string;
  tagline: string;
  summary: string;
  pillars: string[];
}

export interface EducationItem {
  index: string;
  degree: string;
  field: string;
  institution: string;
  highlight?: string;
  status: string;
}

export interface ExperienceItem {
  index: string;
  type: 'INTERNSHIP' | 'JOB SIMULATION';
  role: string;
  organization: string;
  period: string;
  issuedDate: string;
  referenceOrCode: string;
  locationOrPlatform: string;
  summary: string;
  highlights: string[];
  documentUrl: string;
}

export interface CertificationItem {
  index: string;
  title: string;
  issuer: string;
  badge: string;
  duration: string;
  date: string;
  description: string;
  documentUrl: string | null;
}

export type ProjectCategory =
  | 'AI & Machine Learning'
  | 'Web Development'
  | 'IoT & Hardware'
  | 'Cybersecurity';

export interface ProjectSlot {
  index: string;
  slug: string;
  filterGroup: ProjectCategory;
  category: string;
  title: string;
  statusLabel: string;
  /**
   * Local 16:9 project visual stored inside public/assets/projects/
   */
  screenshotUrl: string;
  imageAlt: string;
  shortSummary: string;
  caseStudy: {
    overview: string;
    architectureNote: string;
    challengePlaceholder: string;
    outcomePlaceholder: string;
  };
  technologies: string[];
  /**
   * Verified GitHub repository or live deployment URL when publicly available.
   */
  githubUrl: string | null;
  liveUrl: string | null;
}

export interface SocialLinkSlot {
  id: 'github' | 'linkedin' | 'instagram';
  label: string;
  handlePlaceholder: string;
  url: string | null;
}

export const PORTFOLIO_DATA = {
  brand: {
    name: 'SHEIK JAITH',
    shortRole: 'Developer & AI/DS Student',
    fullIdentity: 'Developer | AI & Data Science Student | Technology Enthusiast',
    location: 'Kumbakonam, Tamil Nadu, India',
    portraitPath: '/portrait.jpg',
    email: 'sheikjaith4@gmail.com',
    phone: '+91 7604979920',
    phoneRaw: '7604979920',
  },
  hero: {
    headlineLines: ['DIGITAL', 'MINDS.', 'CREATIVE', 'SOLUTIONS.'],
    rolesRotator: [
      'Developer & AI/DS Student',
      'Full Stack Web Builder',
      'Cyber Security Explorer',
      'Data Analytics Enthusiast',
    ],
    description:
      'Exploring technology, building digital experiences, and transforming ideas into meaningful solutions.',
    primaryCta: 'EXPLORE MY WORK',
    secondaryCta: 'GET IN TOUCH',
  },
  about: {
    heading: 'BEHIND THE CODE.',
    summary:
      'I am Sheik Jaith, an Artificial Intelligence and Data Science undergraduate at PRIST Deemed to be University in Tamil Nadu, India. I enjoy crafting clean, responsive web applications and exploring the intersection of full-stack development, cyber security, and data analytics—combining core foundations in Python, HTML, CSS, JavaScript, Git, and GitHub with hands-on internship and simulation experience.',
    secondaryNote:
      'Outside coursework, I deepen my understanding through ethical hacking workshops, software development internships, and forensic data analysis simulations.',
  },
  skills: [
    {
      name: 'Python',
      category: 'PROGRAMMING',
      source: 'RESUME VERIFIED',
      code: 'PY-01',
      focus: 'Core programming, scripting & AI/Data Science foundations',
    },
    {
      name: 'HTML5',
      category: 'WEB TECHNOLOGIES',
      source: 'RESUME VERIFIED',
      code: 'WEB-02',
      focus: 'Semantic document architecture & web accessibility',
    },
    {
      name: 'CSS3',
      category: 'WEB TECHNOLOGIES',
      source: 'RESUME VERIFIED',
      code: 'WEB-03',
      focus: 'Responsive layouts, editorial grids & motion systems',
    },
    {
      name: 'JavaScript',
      category: 'WEB TECHNOLOGIES',
      source: 'RESUME VERIFIED',
      code: 'WEB-04',
      focus: 'Interactive browser logic & dynamic front-end interfaces',
    },
    {
      name: 'Git',
      category: 'VERSION CONTROL',
      source: 'RESUME VERIFIED',
      code: 'VCS-05',
      focus: 'Version history, branching & structured commits',
    },
    {
      name: 'GitHub',
      category: 'VERSION CONTROL',
      source: 'RESUME VERIFIED',
      code: 'VCS-06',
      focus: 'Repository hosting & collaborative code workflows',
    },
    {
      name: 'React',
      category: 'APPLIED & EXPLORED',
      source: 'EXISTING PORTFOLIO',
      code: 'APP-07',
      focus: 'Component-driven UI engineering (listed in existing portfolio)',
    },
    {
      name: 'Node.js',
      category: 'APPLIED & EXPLORED',
      source: 'EXISTING PORTFOLIO',
      code: 'APP-08',
      focus: 'Server-side JavaScript runtime (listed in existing portfolio)',
    },
    {
      name: 'Figma',
      category: 'APPLIED & EXPLORED',
      source: 'EXISTING PORTFOLIO',
      code: 'APP-09',
      focus: 'UI/UX wireframing & interface design (listed in existing portfolio)',
    },
  ] as SkillItem[],
  interests: [
    {
      index: '01',
      title: 'Web Development',
      tagline: 'Building fast, responsive applications and intuitive interfaces',
      summary:
        'Engineering clean front-end and full-stack web experiences with strong editorial hierarchy, smooth motion choreography, and cross-device responsiveness.',
      pillars: ['Responsive UI Systems', 'Interactive Motion', 'Web Architecture'],
    },
    {
      index: '02',
      title: 'Cyber Security & Ethical Hacking',
      tagline: 'Studying web application vulnerabilities and defensive engineering',
      summary:
        'Practicing system defense concepts, vulnerability assessment, and web security fundamentals through hands-on security workshops.',
      pillars: ['Web Vulnerabilities', 'System Defense', 'Ethical Hacking'],
    },
    {
      index: '03',
      title: 'Artificial Intelligence & Data Science',
      tagline: 'Applying data analysis, forensic technology, and AI foundations',
      summary:
        'Pursuing B.Tech in AI & Data Science alongside virtual forensic data analysis tasks and Python-based analytical problem solving.',
      pillars: ['AI & DS Coursework', 'Data Analysis', 'Forensic Technology'],
    },
  ] as InterestItem[],
  experience: [
    {
      index: '01',
      type: 'INTERNSHIP',
      role: 'Software Technologies Intern',
      organization: 'Inforios Software Technologies India Private Limited',
      period: '20 Jul 2026 – 07 Aug 2026',
      issuedDate: '07 August 2026',
      referenceOrCode: 'Ref: IL/26/08/005',
      locationOrPlatform: 'TIDEL Neo Thanjavur, Tamil Nadu',
      summary:
        'Completed a full-time 40-hour-per-week software development internship (9 AM – 6 PM schedule), contributing with strong work ethic, adaptability, and core programming problem solving.',
      highlights: [
        '40-hour/week full-time onsite internship',
        'Software development & team collaboration',
        'Verified Internship Completion Letter',
      ],
      documentUrl: '/certificates/internship.pdf',
    },
    {
      index: '02',
      type: 'JOB SIMULATION',
      role: 'Data Analytics Job Simulation',
      organization: 'Deloitte (via Forage)',
      period: 'April 2026',
      issuedDate: 'April 8, 2026',
      referenceOrCode: 'Code: ZFrfoK5kf4Wc8jBm9',
      locationOrPlatform: 'Virtual Job Simulation // Forage',
      summary:
        'Completed practical industry simulation tasks covering Data Analysis and Forensic Technology workflows modeled on Deloitte analytical engagements.',
      highlights: [
        'Data Analysis practical tasks',
        'Forensic Technology workflows',
        'Enrolment Verification: BpCb3Yhf8zcN2a8rs',
      ],
      documentUrl: '/certificates/deloitte.pdf',
    },
  ] as ExperienceItem[],
  education: [
    {
      index: '01',
      degree: 'B.Tech',
      field: 'Artificial Intelligence and Data Science',
      institution: 'PRIST Deemed to be University',
      highlight: 'Reg. No: 2301AD10117',
      status: 'UNDERGRADUATE DEGREE',
    },
    {
      index: '02',
      degree: 'HSC',
      field: 'Higher Secondary Certificate',
      institution: 'Sri Matha Matriculation Higher Secondary School, Kumbakonam',
      highlight: 'Percentage: 86.5%',
      status: 'COMPLETED',
    },
  ] as EducationItem[],
  certifications: [
    {
      index: '01',
      title: 'Introduction to Cyber Security',
      issuer: 'Simplilearn',
      badge: 'Course',
      duration: '10 Days',
      date: '10.01.2024',
      description:
        'Completed 10-day foundational training on cyber security concepts, threat landscapes, and digital safety fundamentals.',
      documentUrl: null,
    },
    {
      index: '02',
      title: 'Ethical Hacking – Web',
      issuer: 'Cappricio Securities',
      badge: 'Security',
      duration: '1 Day Online Workshop',
      date: '02.03.2024',
      description:
        'Participated in one-day practical online workshop covering web application vulnerabilities, penetration testing basics, and web security.',
      documentUrl: '/certificates/cappricio.pdf',
    },
    {
      index: '03',
      title: 'Cyber Security Workshop',
      issuer: 'Brintelli Tech Academy Pvt. Ltd.',
      badge: 'Workshop',
      duration: '1 Day Hands-on Workshop',
      date: '07.03.2026',
      description:
        'Successfully completed one-day hands-on workshop covering core cybersecurity principles, system security, and defense tactics.',
      documentUrl: '/certificates/brintelli.pdf',
    },
  ] as CertificationItem[],
  /**
   * Existing 3 projects preserved intact + expanded project showcase
   * with unique 16:9 visuals under /assets/projects/.
   */
  projects: [
    {
      index: '01',
      slug: 'ecommerce-platform',
      filterGroup: 'Web Development',
      category: 'WEB DEVELOPMENT // EXISTING PORTFOLIO',
      title: 'E-COMMERCE PLATFORM',
      statusLabel: 'FEATURED BUILD',
      screenshotUrl: '/assets/projects/ecommerce-platform.jpg',
      imageAlt: '3D dark SaaS storefront interface preview for E-Commerce Platform',
      shortSummary:
        'Full-stack online storefront architecture built with React, Node.js, and MongoDB for product browsing, cart state, and order workflows.',
      caseStudy: {
        overview:
          'Preserved from existing portfolio: E-Commerce Platform designed around modular product catalogs, cart interactions, and responsive storefront layouts.',
        architectureNote:
          'Technology stack preserved from existing portfolio: React front-end paired with Node.js backend services and MongoDB data persistence.',
        challengePlaceholder:
          'Editable slot: Document key engineering challenges you solved (e.g., state synchronization, cart persistence, API structure).',
        outcomePlaceholder:
          'Editable slot: Add verified outcomes, lessons learned, or link your repository when ready.',
      },
      technologies: ['React', 'Node.js', 'MongoDB'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '02',
      slug: 'ai-analytics-dashboard',
      filterGroup: 'AI & Machine Learning',
      category: 'AI & MACHINE LEARNING // EXISTING PORTFOLIO',
      title: 'AI ANALYTICS DASHBOARD',
      statusLabel: 'FEATURED BUILD',
      screenshotUrl: '/assets/projects/ai-analytics-dashboard.jpg',
      imageAlt: 'Dark glassmorphic AI Analytics Dashboard with glowing data charts and metrics',
      shortSummary:
        'Data-driven analytics platform combining Python and Django services with a reactive Vue.js dashboard for exploring structured metrics.',
      caseStudy: {
        overview:
          'Preserved from existing portfolio: AI Analytics Dashboard focused on surfacing analytical patterns and operational KPIs through clean visual widgets.',
        architectureNote:
          'Technology stack preserved from existing portfolio: Python & Django backend integrated with a reactive Vue.js dashboard interface.',
        challengePlaceholder:
          'Editable slot: Describe data preprocessing, API serialization, or visualization layout decisions.',
        outcomePlaceholder:
          'Editable slot: Attach your repository link or live deployment URL when ready.',
      },
      technologies: ['Python', 'Django', 'Vue.js'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '03',
      slug: 'cyber-security-toolkit',
      filterGroup: 'Cybersecurity',
      category: 'CYBERSECURITY // EXISTING PORTFOLIO',
      title: 'CYBER SECURITY TOOLKIT',
      statusLabel: 'FEATURED BUILD',
      screenshotUrl: '/assets/projects/cyber-security-toolkit.jpg',
      imageAlt: 'Dark architectural network topology and terminal diagnostics visual for Cyber Security Toolkit',
      shortSummary:
        'Modular security utility suite using Python, Bash scripting, and Networking fundamentals for structured system checks and diagnostics.',
      caseStudy: {
        overview:
          'Preserved from existing portfolio: Cyber Security Toolkit centered on educational network diagnostics, automated checks, and defensive analysis.',
        architectureNote:
          'Technology stack preserved from existing portfolio: Python scripting, Bash automation utilities, and Networking diagnostics.',
        challengePlaceholder:
          'Editable slot: Outline safe testing boundaries, script modularity, or networking protocol handling.',
        outcomePlaceholder:
          'Editable slot: Link your source repository and include terminal output documentation.',
      },
      technologies: ['Python', 'Bash', 'Networking'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '04',
      slug: 'ai-resume-analyzer',
      filterGroup: 'AI & Machine Learning',
      category: 'AI & MACHINE LEARNING // NLP & SCORING',
      title: 'AI RESUME ANALYZER',
      statusLabel: 'CASE STUDY READY',
      screenshotUrl: '/assets/projects/ai-resume-analyzer.jpg',
      imageAlt: 'Dark SaaS resume scanning interface showing skill matching and candidate scoring rings',
      shortSummary:
        'Automated resume evaluation concept that parses candidate documents, maps technical skill coverage, and surfaces structured match insights.',
      caseStudy: {
        overview:
          'Concept & portfolio showcase for an AI Resume Analyzer built to extract structured sections from resumes and evaluate skill alignment.',
        architectureNote:
          'Editable stack slot: Update with your exact NLP libraries, parser modules, and UI framework in src/data/portfolio.ts.',
        challengePlaceholder:
          'Editable slot: Document text extraction accuracy, skill taxonomy matching, and scoring transparency.',
        outcomePlaceholder:
          'Editable slot: Add verified GitHub repository and live deployment URLs when published.',
      },
      technologies: ['Python', 'NLP', 'Document Parsing'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '05',
      slug: 'ai-fruit-quality-grading',
      filterGroup: 'AI & Machine Learning',
      category: 'AI & MACHINE LEARNING // COMPUTER VISION',
      title: 'AI-BASED FRUIT QUALITY GRADING SYSTEM',
      statusLabel: 'CASE STUDY READY',
      screenshotUrl: '/assets/projects/fruit-quality-grading.jpg',
      imageAlt: 'Computer vision bounding boxes scanning apples and oranges for quality grading on dark surface',
      shortSummary:
        'Computer-vision inspection workflow designed to classify produce freshness, surface defects, and ripeness grades through automated visual analysis.',
      caseStudy: {
        overview:
          'Visual quality grading system applying automated image classification and surface inspection to categorize fruit grades consistently.',
        architectureNote:
          'Editable stack slot: Specify your dataset, vision model architecture, and inference pipeline in src/data/portfolio.ts.',
        challengePlaceholder:
          'Editable slot: Detail lighting normalization, multi-class ripeness labeling, and visual defect separation.',
        outcomePlaceholder:
          'Editable slot: Link your trained model repository or demo interface when available.',
      },
      technologies: ['Python', 'Computer Vision', 'Classification'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '06',
      slug: 'call-taxi-booking-system',
      filterGroup: 'Web Development',
      category: 'WEB DEVELOPMENT // MOBILITY & DISPATCH',
      title: 'CALL TAXI BOOKING SYSTEM',
      statusLabel: 'CASE STUDY READY',
      screenshotUrl: '/assets/projects/call-taxi-booking.jpg',
      imageAlt: 'Dark isometric city map with glowing orange GPS route and ride dispatch card for Call Taxi Booking System',
      shortSummary:
        'Interactive ride-booking and dispatch interface supporting pickup scheduling, route tracking, and streamlined trip management.',
      caseStudy: {
        overview:
          'Call Taxi Booking System focused on connecting passengers and dispatch workflows with clear route visibility and booking status updates.',
        architectureNote:
          'Editable stack slot: Update with your exact front-end, mapping API, and database stack in src/data/portfolio.ts.',
        challengePlaceholder:
          'Editable slot: Document fare estimation logic, driver assignment flow, and schedule conflict handling.',
        outcomePlaceholder:
          'Editable slot: Attach your verified GitHub URL and live preview link once deployed.',
      },
      technologies: ['Web App', 'GPS Routing', 'Booking Logic'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '07',
      slug: 'car-management-system',
      filterGroup: 'Web Development',
      category: 'WEB DEVELOPMENT // AUTOMOTIVE FLEET',
      title: 'CAR MANAGEMENT SYSTEM',
      statusLabel: 'CASE STUDY READY',
      screenshotUrl: '/assets/projects/car-management-system.jpg',
      imageAlt: 'Dark automotive telemetry dashboard and 3D wireframe sedan for Car Management System',
      shortSummary:
        'Centralized vehicle inventory, maintenance tracking, and fleet record management dashboard built for clear operational visibility.',
      caseStudy: {
        overview:
          'Car Management System structured to organize vehicle profiles, service schedules, and utilization logs in one unified interface.',
        architectureNote:
          'Editable stack slot: Add your exact backend framework, ORM, and UI tools inside src/data/portfolio.ts.',
        challengePlaceholder:
          'Editable slot: Describe vehicle record filtering, maintenance reminder rules, and schema design.',
        outcomePlaceholder:
          'Editable slot: Add verified repository and deployment links when ready.',
      },
      technologies: ['HTML', 'CSS', 'JavaScript'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '08',
      slug: 'photo-studio-management-system',
      filterGroup: 'Web Development',
      category: 'WEB DEVELOPMENT // PYTHON & FLASK',
      title: 'PHOTO STUDIO MANAGEMENT SYSTEM',
      statusLabel: 'VERIFIED REPOSITORY',
      screenshotUrl: '/assets/projects/photo-studio-management.jpg',
      imageAlt: 'Minimalist camera optics and dark photography booking dashboard for Photo Studio Management System',
      shortSummary:
        'Photography studio operations platform built with Python, Flask, SQLAlchemy, and MySQL to manage customers, bookings, and studio workflows.',
      caseStudy: {
        overview:
          'Verified GitHub project (`sheikjaith4/studio`): backend-driven photo studio management system handling customer records, session bookings, and studio data seeding.',
        architectureNote:
          'Verified from repository `requirements.txt`: Python with Flask 3.0.3, Flask-SQLAlchemy, PyMySQL, Cryptography, and Razorpay SDK integration.',
        challengePlaceholder:
          'Structuring relational SQL schemas (`ai_photo_studio_customers.sql`, `models.py`) alongside booking seed scripts and studio AI utilities (`studio_ai.py`).',
        outcomePlaceholder:
          'Public source repository hosted on GitHub with live Vercel deployment configured.',
      },
      technologies: ['Python', 'Flask', 'SQLAlchemy', 'MySQL'],
      githubUrl: 'https://github.com/sheikjaith4/studio',
      liveUrl: 'https://studio-sheik6.vercel.app',
    },
    {
      index: '09',
      slug: 'road-damage-detection-system',
      filterGroup: 'AI & Machine Learning',
      category: 'AI & MACHINE LEARNING // OBJECT DETECTION',
      title: 'ROAD DAMAGE DETECTION SYSTEM',
      statusLabel: 'CASE STUDY READY',
      screenshotUrl: '/assets/projects/road-damage-detection.jpg',
      imageAlt: 'Night-mode asphalt road surface mesh with glowing orange 3D bounding boxes over potholes',
      shortSummary:
        'Automated vision-based road inspection system built to localize potholes and asphalt surface cracks for infrastructure monitoring.',
      caseStudy: {
        overview:
          'Road Damage Detection System utilizing computer-vision bounding-box localization to identify potholes and pavement degradation from road imagery.',
        architectureNote:
          'Editable stack slot: Document your exact object detection model and preprocessing pipeline in src/data/portfolio.ts.',
        challengePlaceholder:
          'Editable slot: Discuss varying asphalt lighting, shadow interference, and multi-scale pothole localization.',
        outcomePlaceholder:
          'Editable slot: Attach verified GitHub repo or test notebook links when published.',
      },
      technologies: ['Python', 'Object Detection', 'Computer Vision'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '10',
      slug: 'smartphone-accident-detection',
      filterGroup: 'IoT & Hardware',
      category: 'IOT & HARDWARE // MOBILE SENSORS',
      title: 'SMARTPHONE SENSOR-BASED REAL-TIME ACCIDENT DETECTION',
      statusLabel: 'CASE STUDY READY',
      screenshotUrl: '/assets/projects/smartphone-accident-detection.jpg',
      imageAlt: 'Dark 3D smartphone displaying orange accelerometer shockwaves and GPS emergency SOS beacon',
      shortSummary:
        'Real-time mobile telemetry concept monitoring accelerometer, gyroscope, and GPS signals to detect severe impact anomalies and trigger alerts.',
      caseStudy: {
        overview:
          'Sensor-driven safety architecture leveraging built-in smartphone motion sensors and GPS coordinates to recognize sudden collision patterns.',
        architectureNote:
          'Editable stack slot: Specify your mobile sensor APIs, threshold/ML filtering, and emergency alert transport in src/data/portfolio.ts.',
        challengePlaceholder:
          'Editable slot: Explain distinguishing genuine crash deceleration spikes from normal phone drops or rough roads.',
        outcomePlaceholder:
          'Editable slot: Link your repository and hardware/sensor test documentation when available.',
      },
      technologies: ['Accelerometer', 'Gyroscope', 'GPS Telemetry'],
      githubUrl: null,
      liveUrl: null,
    },
    {
      index: '11',
      slug: 'zero-trust-access-management-portal',
      filterGroup: 'Cybersecurity',
      category: 'CYBERSECURITY // IDENTITY & ACCESS CONTROL',
      title: 'ZERO-TRUST ACCESS MANAGEMENT PORTAL',
      statusLabel: 'CASE STUDY READY',
      screenshotUrl: '/assets/projects/zero-trust-access-portal.jpg',
      imageAlt: 'Dark Zero-Trust cybersecurity portal with cryptographic shield and identity verification panels',
      shortSummary:
        'Zero-Trust security portal centered on explicit identity verification, least-privilege session policies, and continuous access validation.',
      caseStudy: {
        overview:
          'Zero-Trust Access Management Portal designed around never-trust-always-verify identity checks and granular role-based session policies.',
        architectureNote:
          'Editable stack slot: Add your exact authentication protocol, token/session framework, and policy engine in src/data/portfolio.ts.',
        challengePlaceholder:
          'Editable slot: Document continuous session verification, RBAC policy enforcement, and audit logging.',
        outcomePlaceholder:
          'Editable slot: Attach your verified repository URL and security architecture diagram when ready.',
      },
      technologies: ['Zero-Trust', 'Access Control', 'Authentication'],
      githubUrl: null,
      liveUrl: null,
    },
  ] as ProjectSlot[],
  socialLinks: [
    {
      id: 'github',
      label: 'GitHub',
      handlePlaceholder: '@sheikjaith4',
      url: 'https://github.com/sheikjaith4',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handlePlaceholder: 'sheikjaith4@gmail.com',
      url: null,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      handlePlaceholder: '@_lovely_jaith_',
      url: 'https://www.instagram.com/_lovely_jaith_/',
    },
  ] as SocialLinkSlot[],
  navItems: [
    { id: 'home', label: 'HOME' },
    { id: 'about', label: 'ABOUT' },
    { id: 'skills', label: 'SKILLS' },
    { id: 'experience', label: 'EXPERIENCE' },
    { id: 'education', label: 'EDUCATION' },
    { id: 'certifications', label: 'CERTIFICATIONS' },
    { id: 'work', label: 'WORK' },
    { id: 'terminal', label: 'TERMINAL' },
    { id: 'contact', label: 'CONTACT' },
  ],
};
