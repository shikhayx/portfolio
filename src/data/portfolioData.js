export const personalInfo = {
  name: 'Shikha Yadav',
  shortName: 'SY',
  roleTitle: 'COMPUTER ENGINEERING STUDENT',
  tagline: 'BUILDING DIGITAL EXPERIENCES WITH TECHNOLOGY & CREATIVITY',
  heroIntro:
    'I am a Computer Engineering student passionate about web development, software engineering, technology and creative digital experiences.',
  degree: 'B.Tech – Computer Engineering',
  college: 'Shree L. R. Tiwari College of Engineering',
  location: 'Mumbai, Maharashtra, India',
  email: 'shikhayx@gmail.com',
  github: 'https://github.com/shikhayx',
  linkedin: 'https://linkedin.com/in/shikha-yadav-020b733b8/',
  profileImagePath: '/profile.png',
  animeProfilePath: '/profile.png',
  resumePath: '/Shikha_Yadav_Resume.pdf',
  aboutParagraphs: [
    'I am a Computer Engineering student at Shree L. R. Tiwari College of Engineering in Mumbai, passionate about full-stack web development, backend engineering, and building clean, interactive digital products.',
    'My technical journey spans modern frontend interfaces with React.js, backend APIs using Node.js, Express.js, and Spring Boot, relational and NoSQL databases like MySQL and MongoDB, and data analytics with Microsoft Excel and Power BI.',
  ],
};

export const educationList = [
  {
    id: 'btech',
    level: 'B.Tech Computer Engineering',
    institution: 'Shree L. R. Tiwari College of Engineering',
    score: null,
    details:
      'Pursuing Bachelor of Technology in Computer Engineering with a focus on full-stack web development, software engineering, and database systems.',
    isCurrent: true,
  },
  {
    id: 'hsc',
    level: 'HSC',
    institution: 'Vivek College',
    score: '80.67%',
    details:
      'Completed Higher Secondary Certificate (12th Standard) with strong foundations in mathematics and science.',
    isCurrent: false,
  },
  {
    id: 'ssc',
    level: 'SSC',
    institution: 'Mumbai Public School, Goregaon East',
    score: '87%',
    details:
      'Completed Secondary School Certificate (10th Standard) with distinction.',
    isCurrent: false,
  },
];

export const skillCategories = [
  {
    id: 'frontend',
    title: 'Frontend Development',
    icon: 'Layout',
    glow: 'from-cyan-400 to-blue-500',
    skills: ['HTML', 'CSS', 'JavaScript', 'React.js'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    icon: 'Server',
    glow: 'from-purple-500 to-indigo-500',
    skills: ['Node.js', 'Express.js', 'Spring Boot'],
  },
  {
    id: 'languages',
    title: 'Programming Languages',
    icon: 'Code2',
    glow: 'from-indigo-400 to-cyan-400',
    skills: ['Java', 'Python', 'JavaScript'],
  },
  {
    id: 'database',
    title: 'Database',
    icon: 'Database',
    glow: 'from-emerald-400 to-cyan-500',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    id: 'tools',
    title: 'Tools & Analytics',
    icon: 'BarChart3',
    glow: 'from-fuchsia-500 to-purple-500',
    skills: ['Git & GitHub', 'Microsoft Excel', 'Power BI'],
  },
];

// Easily editable project entries — add your actual GitHub & Live Demo URLs when ready.
export const projectsList = [
  {
    id: 'jeevanlink',
    title: 'JeevanLink',
    category: 'MERN Stack',
    description:
      'QR-Based Hospital & Patient Management System. A MERN application connecting patients and hospitals through unique QR codes, including patient identification and hospital-side patient record management.',
    techStack: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'QR Code', 'REST APIs'],
    githubUrl: null,
    liveUrl: null,
    accent: 'from-cyan-500/20 via-teal-500/10 to-transparent',
  },
  {
    id: 'urbanqr',
    title: 'UrbanQR',
    category: 'MERN Stack',
    description:
      'A QR-based streetlight and civic complaint web application where users scan pole QR codes to identify locations and report civic issues.',
    techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    githubUrl: null,
    liveUrl: null,
    accent: 'from-emerald-500/20 via-cyan-500/10 to-transparent',
  },
  {
    id: 'skillsync-ai',
    title: 'SkillSync AI',
    category: 'Decision Support Platform',
    description:
      'An AI-powered district-level demand-supply gap decision support platform for skill training in Maharashtra.',
    techStack: ['React.js', 'Node.js', 'Analytics', 'REST APIs'],
    githubUrl: null,
    liveUrl: null,
    accent: 'from-indigo-500/20 via-cyan-500/10 to-transparent',
  },
];

export const achievementsList = [
  {
    id: 'ieee-neofuture',
    title: 'IEEE NEOFUTURE National-Level Hackathon – 1st Place',
    organization: 'IEEE NEOFUTURE',
    year: 'Verified Achievement',
    badge: '1st Place • National Level',
    description:
      'Secured first place at the IEEE NEOFUTURE National-Level Hackathon by designing and building an innovative technical solution under competitive hackathon constraints.',
    icon: 'Trophy',
    accent: 'from-amber-400/25 via-cyan-500/15 to-purple-500/20',
  },
  {
    id: 'moscow-olympiad',
    title: 'International Olympiad of Metropolises, Moscow, Russia (2019)',
    organization: '4th International Olympiad of Metropolises',
    year: '2019',
    badge: 'Selected Among 8 Students • Mumbai',
    description:
      'Selected among 8 students to represent Mumbai at the 4th International Olympiad of Metropolises held in Moscow, Russia in 2019.',
    icon: 'Medal',
    accent: 'from-cyan-400/25 via-blue-500/15 to-purple-600/20',
    articleUrl:
      'https://www.theindianwire.com/education/8-bmc-school-students-represents-mumbai-international-olympiad-metropolises-russia-162571/',
  },
];

export const chatbotQuickQuestions = [
  'Who is Shikha?',
  'What are her technical skills?',
  'Tell me about her projects.',
  'What is her educational background?',
  'How can I contact her?',
  'Is she available for internships?',
];
