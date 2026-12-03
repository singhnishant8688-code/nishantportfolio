export type ProjectCategory = 'All' | 'Frontend';

export interface Project {
  id: string;
  index: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  tagline: string;
  description: string;
  year: string;
  focus: string;
  role: string;
  highlights: string[];
  stack: string[];
  liveUrl: string;
  theme: 'crimson-saas';
}

export interface JourneyItem {
  period: string;
  role: string;
  company: string;
  summary: string;
  highlights: string[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  description: string;
  tags: string[];
}

export const PORTFOLIO_DATA = {
  brand: {
    logoText: 'NISHANT',
    fullName: 'Nishant Singh',
    greeting: "Hello, I'm",
    displayName: 'NISHANT',
    roleTitle: 'FRONTEND DEVELOPER · REACT & PYTHON LEARNER',
    availability: 'Web Dev & Data Science Enthusiast',
    bioLines: [
      'Web development & data science enthusiast.',
      'Skilled in frontend dev with HTML, CSS & JavaScript.',
      'Currently learning React & Python to grow in web dev & data science.',
    ],
    portraitUrl: '/images/portrait.jpg',
    email: 'singhnishant8688@gmail.com',
    location: 'Delhi',
  },

  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'About', href: '#about' },
    { label: 'Journey', href: '#journey' },
    { label: 'Contact', href: '#contact' },
  ],

  projects: [
    {
      id: 'kashi-trip-travels',
      index: '01',
      title: 'KASHITRIPTRAVELS',
      category: 'Frontend',
      tagline: 'Taxi Service & Spiritual Tour Booking Platform.',
      description:
        'A responsive travel and cab booking web app for Varanasi, Ayodhya, Prayagraj & Sarnath—featuring AC cab selection, boat & hotel bookings, interactive side drawer, fare calculator modal, and WhatsApp booking flow.',
      year: '2026',
      focus: 'Frontend Web Development',
      role: 'Frontend Developer',
      highlights: ['Cab & Tour Booking UI', 'Interactive Modals & Drawer', 'WhatsApp Fare Flow'],
      stack: ['HTML', 'CSS', 'JavaScript'],
      liveUrl: 'https://kashitourandtrip.vercel.app/',
      theme: 'crimson-saas',
    },
  ] as Project[],

  techPlatforms: [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React (Learning)',
    'Frontend Dev',
    'Responsive UI',
    'Python (Learning)',
    'Data Science Enthusiast',
    'Web Development',
  ],

  skillGroups: [
    {
      title: 'Frontend Development',
      description:
        'Building clean, structured, and responsive web interfaces with attention to layout, typography, and interactivity.',
      tags: ['HTML', 'CSS', 'JavaScript'],
    },
    {
      title: 'Web Development Enthusiast',
      description:
        'Learning React components alongside modern frontend patterns, responsive layouts, and interactive web UI.',
      tags: ['React (Learning)', 'Responsive Design', 'DOM Scripting'],
    },
    {
      title: 'Data Science & Python Learner',
      description:
        'Actively learning Python programming fundamentals and building a strong base in data science concepts.',
      tags: ['Python (Learning)', 'Data Science', 'Problem Solving'],
    },
  ] as SkillGroup[],

  processSteps: [
    {
      number: '01',
      title: 'LEARN',
      description: 'Continuously strengthening core fundamentals in web development and Python.',
    },
    {
      number: '02',
      title: 'STRUCTURE',
      description: 'Planning clean, semantic HTML layout and responsive page hierarchy.',
    },
    {
      number: '03',
      title: 'STYLE & CODE',
      description: 'Crafting engaging interfaces with CSS styling and interactive JavaScript.',
    },
    {
      number: '04',
      title: 'ITERATE',
      description: 'Testing across screen sizes and refining every detail step by step.',
    },
  ] as ProcessStep[],

  journey: [
    {
      period: 'NOW',
      role: 'Frontend Developer · React & Python Learner',
      company: 'Web Dev & Data Science Enthusiast',
      summary:
        'Building frontend projects using HTML, CSS, and JavaScript while actively learning React for UI and Python for data science.',
      highlights: [
        'Designing and building responsive web interfaces and learning React',
        'Learning Python fundamentals toward data analysis and data science',
      ],
    },
    {
      period: 'FRONTEND',
      role: 'HTML, CSS & JavaScript Foundations',
      company: 'Core Web Skills',
      summary:
        'Developed practical knowledge of semantic HTML, modern CSS layouts, and client-side JavaScript interactivity.',
      highlights: [
        'Structured clean page layouts with responsive styling',
        'Added interactive behavior using JavaScript',
      ],
    },
    {
      period: 'DATA PATH',
      role: 'Data Science Exploration',
      company: 'Python Learning Journey',
      summary:
        'Passionate about understanding data, logic, and how Python powers modern data science workflows.',
      highlights: [
        'Practicing Python syntax, logic, and problem-solving',
        'Building curiosity in data-driven thinking and analysis',
      ],
    },
  ] as JourneyItem[],

  socials: [
    {
      label: 'Email',
      value: 'singhnishant8688@gmail.com',
      href: 'mailto:singhnishant8688@gmail.com',
      copyable: true,
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/nishant-singh-a8927b253',
      href: 'https://www.linkedin.com/in/nishant-singh-a8927b253/',
      copyable: false,
    },
    {
      label: 'GitHub',
      value: 'github.com/singhnishant8688-code',
      href: 'https://github.com/singhnishant8688-code',
      copyable: false,
    },
  ],
};
