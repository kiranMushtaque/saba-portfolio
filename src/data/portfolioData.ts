/**
 * Centralized Portfolio Content & Media Configuration
 * ---------------------------------------------------
 * Update any text, image paths, CV link, or contact details in this single file.
 * Leave image strings as "" to display clean editorial photo placeholders.
 * Set `sectionVisibility.education` to `true` once real education details are added.
 */

export interface PortfolioProject {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  imageLabel: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  label: string;
  responsibilities: string[];
}

export interface EventItem {
  id: string;
  index: string;
  title: string;
  venueOrContext?: string;
  image: string;
}

export interface BeyondWorkItem {
  id: string;
  title: string;
  image: string;
}

export const portfolioData = {
  seo: {
    title: 'Saba Shah — Brand Manager & Marketing Strategist',
    description:
      'Professional portfolio of Saba Shah, Brand Management and Marketing professional in Karachi, Pakistan.',
  },

  sectionVisibility: {
    // Hidden by default until real academic/certification details are provided
    education: false,
  },

  profile: {
    name: 'Saba Shah',
    location: 'Karachi, Pakistan',
    tagline: 'Building Brands. Creating Experiences. Making Things Happen.',
    disciplines: [
      'Brand Management',
      'Marketing',
      'Digital Strategy',
      'Event & Partnership Management',
    ],
    // Replace "" with your portrait image path, e.g. "/images/saba-profile.jpg"
    profileImage: '',
    profileImageLabel: 'Profile Portrait · 3:4',
    // Replace "" with your CV file path, e.g. "/cv/Saba-Shah-CV.pdf"
    cvUrl: '',
    homeIntro: [
      'Welcome to my professional portfolio. I am a marketing and brand management professional with experience in brand development, digital marketing, social media management, event partnerships and business operations.',
      'I enjoy building brand identities, developing creative marketing ideas, managing collaborations and turning opportunities into successful projects.',
    ],
  },

  about: {
    heading: 'About Me',
    paragraphs: [
      'I am a marketing and brand management professional with practical experience in brand development, marketing communications, social media management, event coordination and business operations.',
      'My professional journey combines creative thinking, strategic planning, communication and execution. I enjoy exploring new opportunities, building professional relationships and creating meaningful brand experiences.',
    ],
  },

  experience: {
    heading: 'Professional Experience',
    items: [
      {
        id: 'brand-manager-nature',
        title: 'Brand Manager — Nature',
        label: 'Key Responsibilities',
        responsibilities: [
          'Brand management and positioning.',
          'Social media strategy and content planning.',
          'Digital marketing and promotional campaigns.',
          'Marketing communications and brand storytelling.',
          'Campaign planning and execution.',
          'Competitor analysis and market positioning.',
          'Influencer and barter collaborations.',
          'Event partnerships and brand activations.',
          'Coordination with creative and design teams.',
          'Customer engagement and promotional strategies.',
        ],
      },
      {
        id: 'previous-experience',
        title: 'Previous Experience',
        label: 'Core Focus',
        responsibilities: [
          'Administrative coordination and office operations.',
          'Documentation and organizational management.',
          'Marketing coordination and promotional activities.',
          'Business communication and operational support.',
        ],
      },
    ] as ExperienceItem[],
  },

  portfolio: {
    heading: 'My Portfolio — Brands & Projects',
    projects: [
      {
        id: 'nature-water',
        title: 'Nature Water',
        category: 'Consumer Brand · Positioning & Campaigns',
        description:
          'Brand management, positioning, digital campaigns, product marketing, promotional activities and brand partnerships.',
        image: '',
        imageLabel: 'Nature Water Visual · 4:3',
      },
      {
        id: 'asia-water',
        title: 'Asia Water',
        category: 'Distribution · B2B & Promotional Marketing',
        description:
          'Promotional campaigns, bulk sales marketing, distributor-focused promotions and advertising communication.',
        image: '',
        imageLabel: 'Asia Water Visual · 4:3',
      },
      {
        id: 'nature-custom',
        title: 'Nature Custom',
        category: 'Corporate Branding · Custom Identity',
        description:
          'Custom-branded bottled water, corporate branding, brand identity and promotional communication.',
        image: '',
        imageLabel: 'Nature Custom Visual · 4:3',
      },
      {
        id: 'pardah-collection',
        title: 'Pardah Collection',
        category: 'Fashion · Creative Direction & Strategy',
        description:
          'Fashion brand development, brand identity, positioning, creative direction and digital marketing concepts.',
        image: '',
        imageLabel: 'Pardah Collection Visual · 4:3',
      },
    ] as PortfolioProject[],
  },

  events: {
    heading: 'Events & Brand Activations',
    roleSummary:
      'Brand Manager | Event & Partnership Management | Marketing & Project Coordination',
    listTitle: 'Selected Events & Experiences',
    selectedEvents: [
      { id: 'expo-events', index: '01', title: 'EXPO Events', image: '' },
      {
        id: 'ptbpl-cricket',
        index: '02',
        title: "PTBPL Women's Cricket League",
        image: '',
      },
      { id: 'healthcare-expo', index: '03', title: 'Healthcare Expo', image: '' },
      { id: 'ieeep-fair-expo', index: '04', title: 'IEEEP Fair Expo', image: '' },
      { id: 'book-fair', index: '05', title: 'Book Fair', image: '' },
      { id: 'iba-techbaithak', index: '06', title: 'IBA TechBaithak', image: '' },
      {
        id: 'she-rides-iqra',
        index: '07',
        title: 'She Rides — IQRA University',
        image: '',
      },
      {
        id: 'ziauddin-bakesale',
        index: '08',
        title: 'Ziauddin University Bakesale',
        image: '',
      },
      {
        id: 'pak-sa-economic',
        index: '09',
        title: 'Pakistan–South Africa Economic Council Event — Governor House',
        image: '',
      },
      {
        id: 'vfat-blood-drive',
        index: '10',
        title: 'VFAT Blood Donation Drive — Governor House',
        image: '',
      },
      {
        id: 'iqra-aks-photowalk',
        index: '11',
        title: 'IQRA University AKS PhotoWalk',
        image: '',
      },
      {
        id: 'iqra-spectrum',
        index: '12',
        title: 'IQRA University Spectrum 2.0',
        image: '',
      },
      {
        id: 'greenwich-convocation',
        index: '13',
        title: 'Greenwich University 25th Convocation — Governor House',
        image: '',
      },
    ] as EventItem[],
    execution: {
      heading: 'Event Management & Execution',
      intro:
        'I manage the event lifecycle, from identifying opportunities and developing partnerships to planning, coordination and on-ground execution.',
      keyAreasTitle: 'Key Areas',
      keyAreas: [
        'Event opportunity identification and partnership development.',
        'Client and stakeholder communication.',
        'Event proposals and management coordination.',
        'Budget and event requirement discussions.',
        'Event branding, stalls, backdrops and promotional materials.',
        'Creative team and logistics coordination.',
        'On-ground event supervision and execution.',
        'Post-event follow-ups and coordination.',
      ],
    },
  },

  skills: {
    heading: 'Skills & Expertise',
    groups: [
      {
        id: 'professional',
        title: 'Professional Skills',
        items: [
          'Brand Management',
          'Marketing Strategy',
          'Digital Marketing',
          'Social Media Management',
          'Event Management',
          'Brand Positioning',
          'Marketing Communications',
          'Campaign Management',
          'Partnership Development',
          'Business Coordination',
          'Administrative Operations',
        ],
      },
      {
        id: 'creative',
        title: 'Creative Skills',
        items: [
          'Creative Concept Development',
          'Advertising Ideas',
          'Content Planning',
          'Visual Content Strategy',
          'Brand Storytelling',
          'Creative Direction',
        ],
      },
    ],
  },

  education: {
    heading: 'Education & Certifications',
    items: [
      { id: 'academic', title: 'Academic Qualifications', detail: '' },
      { id: 'certifications', title: 'Professional Certifications', detail: '' },
      { id: 'digital-marketing', title: 'Digital Marketing Training', detail: '' },
      { id: 'google-ads', title: 'Google Ads Learning', detail: '' },
      { id: 'workshops', title: 'Workshops & Professional Development', detail: '' },
    ],
  },

  beyondWork: {
    heading: 'Beyond Work | My Personal Side',
    intro:
      'A glimpse into my interests, creativity and experiences beyond my professional journey.',
    items: [
      { id: 'motorcycle-riding', title: 'Motorcycle Riding', image: '' },
      { id: 'exploring-places', title: 'Exploring New Places', image: '' },
      { id: 'personal-creativity', title: 'Personal Creativity', image: '' },
      { id: 'makeup-beauty', title: 'Makeup & Beauty', image: '' },
      { id: 'henna-art', title: 'Henna Art', image: '' },
    ] as BeyondWorkItem[],
  },

  contact: {
    heading: 'Contact Me',
    headline: "Let's Connect & Create Opportunities.",
    subtext:
      'For professional collaborations, brand partnerships, marketing projects and event opportunities.',
    location: 'Karachi, Pakistan',
    // Replace "" with real values when ready; empty strings display "To be added"
    linkedinUrl: '',
    linkedinLabel: 'To be added',
    email: '',
    emailLabel: 'To be added',
    whatsappNumber: '',
    whatsappLabel: 'To be added',
  },
};
