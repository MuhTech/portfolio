/**
 * Central editable portfolio content file.
 * Update personal details, links, images, projects, services, and timeline entries here.
 * Any value marked with `isPlaceholder: true` should be replaced with your verified contact details before publishing.
 */

export type ProjectCategory = 'all' | 'web' | 'branding';

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  status: string;
  summary: string;
  fullDescription: string;
  focusAreas: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  skills: string[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string;
  inquirySubject: string;
}

export interface TimelineEntry {
  id: string;
  type: 'Education' | 'Training' | 'Experience';
  title: string;
  organization: string;
  timeframe: string;
  description: string;
  isEditableNote?: string;
}

export interface SocialLinkItem {
  id: 'email' | 'whatsapp' | 'github' | 'linkedin' | 'instagram';
  label: string;
  displayValue: string;
  href: string;
  isPlaceholder: boolean;
}

export const SITE_INFO = {
  initials: 'MK',
  fullName: 'Muharami Kapera',
  title: 'Web Designer & Graphic Designer',
  heroHeadline: 'Designing Digital Experiences That Make Brands Stand Out.',
  heroSupportingText:
    "I'm Muharami Kapera, a Web Designer and Graphic Designer passionate about building beautiful digital experiences and meaningful visual identities.",
  availabilityNote: 'Available for international freelance projects, remote roles, and creative collaborations.',
  locationLabel: 'Based in Tanzania · Working Worldwide',
  portraitImage: '/src/assets/images/hero_portrait_mk_1797695052995.jpg',
  portraitAlt: 'Editorial studio portrait placeholder for Muharami Kapera',
  portraitReplaceHint: 'Replace portrait image in src/data/portfolioData.ts',
  copyrightYear: new Date().getFullYear(),
};

export const ABOUT_CONTENT = {
  heading: 'Crafting purposeful digital presence across web, brand, and visual communication.',
  paragraphs: [
    'I am a multidisciplinary creative working at the intersection of web design, graphic design, and digital product experiences. My focus is translating ideas and business goals into clear, memorable interfaces and cohesive visual systems that hold attention.',
    'Whether shaping a responsive website, establishing a brand identity from the ground up, or refining visual communication for digital platforms, I prioritize structure, clarity, and thoughtful craftsmanship over unnecessary complexity.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Creative Problem-Solving',
      description: 'Approaching design challenges by understanding the audience, clarifying objectives, and building focused visual solutions.',
    },
    {
      index: '02',
      title: 'Visual Communication',
      description: 'Organizing typography, imagery, hierarchy, and color so every piece communicates with quiet precision and intent.',
    },
    {
      index: '03',
      title: 'Website Design',
      description: 'Designing clean, responsive websites structured to look refined and perform seamlessly across desktop, tablet, and mobile.',
    },
    {
      index: '04',
      title: 'Brand Identity',
      description: 'Developing distinctive logos, visual systems, and guidelines that help emerging initiatives and businesses stand apart.',
    },
    {
      index: '05',
      title: 'Digital Product Development',
      description: 'Bridging visual design with modern frontend technologies to bring concepts and startup platforms to life.',
    },
    {
      index: '06',
      title: 'Continuous Learning & Innovation',
      description: 'Actively sharpening technical fluency across modern web workflows, digital tools, and emerging creative practices.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'web-design',
    index: '01',
    title: 'Web Design',
    description: 'Interfaces and frontends built for clarity, responsiveness, and strong visual hierarchy.',
    skills: [
      'Responsive website design',
      'UI/UX design',
      'WordPress',
      'React',
      'TypeScript',
      'HTML and CSS',
    ],
  },
  {
    id: 'graphic-design',
    index: '02',
    title: 'Graphic Design',
    description: 'Brand systems and visual assets designed for digital consistency and recognition.',
    skills: [
      'Adobe Photoshop',
      'Canva',
      'Logo design',
      'Brand identity',
      'Social media graphics',
      'Marketing materials',
    ],
  },
  {
    id: 'digital-tech',
    index: '03',
    title: 'Digital & Technology',
    description: 'Technical foundations and modern workflows that support creative execution.',
    skills: [
      'Python fundamentals',
      'AI-assisted development',
      'Digital marketing',
      'Workflow automation',
      'Technical troubleshooting',
    ],
  },
];

/**
 * Add new projects by appending an object following the ProjectItem interface below.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'foundix',
    title: 'Foundix',
    category: 'web',
    categoryLabel: 'Web & Technology Initiative',
    status: 'Active startup project',
    summary:
      'A technology startup initiative focused on digital solutions, technology services, and products.',
    fullDescription:
      'Foundix serves as a technology startup initiative centered on building practical digital solutions, technology services, and modern web-based products. The web presence emphasizes clarity, structured service presentation, and a modern dark-toned visual direction tailored for credibility with prospective partners and clients.',
    focusAreas: [
      'Startup web presence & responsive layout',
      'Service & solution architecture',
      'Visual identity alignment for technology positioning',
    ],
    technologies: ['Web Design', 'UI/UX', 'Frontend Development', 'Brand Direction'],
    image: '/src/assets/images/project_foundix_1797695055510.jpg',
    imageAlt: 'Foundix dark technology startup website showcase on matte black laptop',
    liveUrl: 'https://foundix-website.muharamikapera.workers.dev/',
  },
  {
    id: 'kazilink',
    title: 'KaziLink',
    category: 'web',
    categoryLabel: 'Digital Platform Concept',
    status: 'Ongoing development',
    summary:
      'A Tanzania-focused digital employment and opportunities marketplace connecting people with jobs and opportunities.',
    fullDescription:
      'KaziLink is an ongoing digital platform initiative designed to connect job seekers and individuals across Tanzania with employment listings and meaningful opportunities. Current work focuses on crafting intuitive mobile-first user journeys, accessible browsing flows, and a trustworthy visual system for a growing local ecosystem.',
    focusAreas: [
      'Marketplace interface & user flow design',
      'Mobile-first responsive architecture',
      'Opportunity discovery experience',
    ],
    technologies: ['Product Design', 'UI/UX', 'React', 'TypeScript'],
    image: '/src/assets/images/project_kazilink_1797695053902.jpg',
    imageAlt: 'KaziLink digital opportunities platform preview on tablet and smartphone',
  },
  {
    id: 'muhgraphix',
    title: 'MuhGraphix',
    category: 'branding',
    categoryLabel: 'Creative & Branding Practice',
    status: 'Active creative brand',
    summary:
      'A graphic design brand focused on visual communication, branding, and digital creative services.',
    fullDescription:
      'MuhGraphix is a personal creative brand dedicated to visual communication, logo and identity design, marketing collateral, and social media graphics. The brand reflects a structured, detail-driven approach to helping businesses, creators, and startups present themselves with polish across print and digital channels.',
    focusAreas: [
      'Logo design & visual identity systems',
      'Digital marketing & social media graphics',
      'Brand stationery & presentation assets',
    ],
    technologies: ['Brand Identity', 'Logo Design', 'Adobe Photoshop', 'Canva'],
    image: '/src/assets/images/project_muhgraphix_1797695055164.jpg',
    imageAlt: 'MuhGraphix luxury brand identity flatlay with stationery and gold foil details',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-design-dev',
    index: '01',
    title: 'Website Design & Development',
    description:
      'Custom, responsive websites designed around your goals and built for speed, usability, and clean visual impact across every screen.',
    deliverables: 'Layout Design · Responsive Build · Launch Support',
    inquirySubject: 'Inquiry: Website Design & Development',
  },
  {
    id: 'graphic-design',
    index: '02',
    title: 'Graphic Design',
    description:
      'Thoughtful visual assets for campaigns, presentations, and digital platforms that communicate your message with clarity and consistency.',
    deliverables: 'Marketing Assets · Digital Collateral · Print Layouts',
    inquirySubject: 'Inquiry: Graphic Design Services',
  },
  {
    id: 'logo-brand-identity',
    index: '03',
    title: 'Logo & Brand Identity Design',
    description:
      'Distinctive logo marks, typography pairings, color palettes, and visual guidelines that give your brand a cohesive and memorable presence.',
    deliverables: 'Primary Mark · Color & Type System · Usage Guide',
    inquirySubject: 'Inquiry: Logo & Brand Identity Design',
  },
  {
    id: 'social-media-design',
    index: '04',
    title: 'Social Media Design',
    description:
      'Cohesive post templates, campaign visuals, and profile branding crafted to elevate engagement and maintain visual harmony across channels.',
    deliverables: 'Post Systems · Campaign Graphics · Channel Kits',
    inquirySubject: 'Inquiry: Social Media Design',
  },
  {
    id: 'landing-page-design',
    index: '05',
    title: 'Landing Page Design',
    description:
      'Focused single-page experiences structured to introduce products, validate startups, and guide visitors naturally toward inquiry or action.',
    deliverables: 'Wireframe · High-Fidelity Design · Conversion Flow',
    inquirySubject: 'Inquiry: Landing Page Design',
  },
  {
    id: 'website-redesign',
    index: '06',
    title: 'Website Redesign',
    description:
      'Modernizing outdated websites with improved hierarchy, sharper visual identity, cleaner mobile responsiveness, and refined user journeys.',
    deliverables: 'UX Audit · Visual Refresh · Modernized Build',
    inquirySubject: 'Inquiry: Website Redesign',
  },
];

/**
 * Edit this array to add confirmed dates, roles, certificates, or workshops.
 * Intentionally avoids fabricated graduation status, dates, or employers.
 */
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'must-education',
    type: 'Education',
    title: 'Telecommunication Engineering Studies',
    organization: 'Mbeya University of Science and Technology',
    timeframe: 'Dates editable',
    description:
      'Academic studies in Telecommunication Engineering building analytical thinking, technical troubleshooting discipline, and strong foundations in digital systems.',
    isEditableNote: 'Update study dates or status in src/data/portfolioData.ts',
  },
  {
    id: 'practical-design-practice',
    type: 'Experience',
    title: 'Independent Web & Graphic Design Practice',
    organization: 'MuhGraphix & Foundix Initiatives',
    timeframe: 'Ongoing · Editable',
    description:
      'Hands-on work spanning visual communication, brand identity systems, responsive website design, and early-stage digital product initiatives including Foundix and KaziLink.',
    isEditableNote: 'Replace or expand with client roles and confirmed timeframes',
  },
  {
    id: 'technical-training',
    type: 'Training',
    title: 'Web Development, UI/UX & Digital Workflow Training',
    organization: 'Editable Training Entry',
    timeframe: 'Add dates',
    description:
      'Continuous self-directed and practical learning across responsive web design, React, TypeScript, WordPress, Python fundamentals, and AI-assisted development workflows.',
    isEditableNote: 'Add specific certifications or courses as completed',
  },
];

/**
 * Replace placeholder hrefs and display values with your real verified contact channels.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'Add your email address',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    displayValue: 'Add your WhatsApp link',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/your-username',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/your-profile',
    href: '#contact',
    isPlaceholder: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    displayValue: '@your-handle',
    href: '#contact',
    isPlaceholder: true,
  },
];
