/**
 * Central editable portfolio content file.
 * Update personal details, links, images, projects, services, and timeline entries here.
 * Set `isPlaceholder: false` on any social link once you add its real URL so it appears publicly.
 */

import heroPortraitImage from '../assets/images/hero_portrait_mk_1797695052995.webp';
import foundixImage from '../assets/images/project_foundix_1797695055510.webp';
import kazilinkImage from '../assets/images/project_kazilink_1797695053902.webp';
import muhgraphixImage from '../assets/images/project_muhgraphix_1797695055164.webp';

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
  email: 'muharamikapera@gmail.com',
  heroHeadline: 'Designing Digital Experiences That Make Brands Stand Out.',
  heroSupportingText:
    "I'm Muharami Kapera, a Web Designer and Graphic Designer passionate about building beautiful digital experiences and meaningful visual identities.",
  availabilityNote:
    'Available for international freelance projects, remote roles, and creative collaborations.',
  locationLabel: 'Based in Tanzania · Working Worldwide',
  portraitImage: heroPortraitImage,
  portraitAlt: 'Editorial studio portrait for Muharami Kapera',
  copyrightYear: new Date().getFullYear(),
};

/**
 * Set VITE_CONTACT_FORM_ENDPOINT in your hosting environment (e.g. a Formspree endpoint URL)
 * to enable direct background form submissions. Without it, the form gracefully opens a
 * pre-filled email draft via mailto: and lets visitors copy their message summary.
 */
export const CONTACT_FORM_CONFIG = {
  endpoint: (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined)?.trim() || '',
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
      description:
        'Approaching design challenges by understanding the audience, clarifying objectives, and building focused visual solutions.',
    },
    {
      index: '02',
      title: 'Visual Communication',
      description:
        'Organizing typography, imagery, hierarchy, and color so every piece communicates with quiet precision and intent.',
    },
    {
      index: '03',
      title: 'Website Design',
      description:
        'Designing clean, responsive websites structured to look refined and perform seamlessly across desktop, tablet, and mobile.',
    },
    {
      index: '04',
      title: 'Brand Identity',
      description:
        'Developing distinctive logos, visual systems, and guidelines that help emerging initiatives and businesses stand apart.',
    },
    {
      index: '05',
      title: 'Digital Product Development',
      description:
        'Bridging visual design with modern frontend technologies to bring concepts and startup platforms to life.',
    },
    {
      index: '06',
      title: 'Continuous Learning & Innovation',
      description:
        'Actively sharpening technical fluency across modern web workflows, digital tools, and emerging creative practices.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'web-design',
    index: '01',
    title: 'Web Design',
    description:
      'Interfaces and frontends built for clarity, responsiveness, and strong visual hierarchy.',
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
    description:
      'Brand systems and visual assets designed for digital consistency and recognition.',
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
    description:
      'Technical foundations and modern workflows that support creative execution.',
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
 * Add new projects by importing their image at the top of this file and
 * appending an object following the ProjectItem interface below.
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
    image: foundixImage,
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
    image: kazilinkImage,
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
    image: muhgraphixImage,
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
 * Update timeframe values or add completed courses, roles, and dates here as milestones are confirmed.
 * Deliberately excludes unverified graduation dates, employment titles, or certificates.
 */
export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    id: 'must-education',
    type: 'Education',
    title: 'Telecommunication Engineering Studies',
    organization: 'Mbeya University of Science and Technology',
    timeframe: 'Higher Education',
    description:
      'Academic studies in Telecommunication Engineering building analytical thinking, technical troubleshooting discipline, and strong foundations in digital systems.',
  },
  {
    id: 'practical-design-practice',
    type: 'Experience',
    title: 'Independent Web & Graphic Design Practice',
    organization: 'Foundix, KaziLink & MuhGraphix',
    timeframe: 'Current Focus',
    description:
      'Hands-on work spanning visual communication, brand identity systems, responsive website design, and early-stage digital product initiatives including Foundix and KaziLink.',
  },
  {
    id: 'technical-training',
    type: 'Training',
    title: 'Web Development & Visual Design Foundations',
    organization: 'Self-Directed Study & Applied Projects',
    timeframe: 'Continuous Learning',
    description:
      'Ongoing practical skill development across responsive web design, UI/UX principles, React, TypeScript, WordPress, Python fundamentals, and AI-assisted development workflows.',
  },
];

/**
 * Verified links are displayed automatically.
 * Add your WhatsApp (https://wa.me/YOURNUMBER), LinkedIn, and Instagram URLs below
 * and switch `isPlaceholder` to `false` to publish them on the site.
 */
export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'email',
    label: 'Email',
    displayValue: 'muharamikapera@gmail.com',
    href: 'mailto:muharamikapera@gmail.com',
    isPlaceholder: false,
  },
  {
    id: 'github',
    label: 'GitHub',
    displayValue: 'github.com/MuhTech',
    href: 'https://github.com/MuhTech',
    isPlaceholder: false,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    displayValue: 'Add your WhatsApp link',
    href: '',
    isPlaceholder: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    displayValue: 'linkedin.com/in/your-profile',
    href: '',
    isPlaceholder: true,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    displayValue: '@your-handle',
    href: '',
    isPlaceholder: true,
  },
];

export const ACTIVE_SOCIAL_LINKS = SOCIAL_LINKS.filter(
  (link) => !link.isPlaceholder && Boolean(link.href)
);
