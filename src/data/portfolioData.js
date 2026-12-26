export const PROFILE = {
  firstName: 'Surya Prakash',
  lastName: 'Yadagiri',
  initials: 'SP',
  location: 'Kanigiri, AP',
  fullLocation: 'Kanigiri, Andhra Pradesh, India',
  email: 'suryayadagiri774@gmail.com',
  phone: '7569995465',
  linkedin: 'https://www.linkedin.com/in/surya-prakash-yadagiri-831922290/',
  github: 'https://github.com/suryayadagiri',
  degreeShort: 'B.Tech CS (AI & ML)',
  graduationYear: 'Class of 2026',
  cgpa: '8.26',
  availability: 'Open to entry-level roles',
};

export const ROLE_LENSES = [
  {
    id: 'aiml',
    label: 'AI & ML',
    headline: 'Artificial Intelligence & Machine Learning',
    summary:
      'Building practical intelligent systems — from privacy-preserving facial authentication to multi-modal NLP applications in Python.',
    focusTags: ['Machine Learning', 'Deep Learning', 'DeepFace', 'NLP'],
  },
  {
    id: 'cv',
    label: 'Computer Vision',
    headline: 'Computer Vision & OCR Engineering',
    summary:
      'Designing image and video processing pipelines using OpenCV, object detection, speed estimation, and optical character recognition.',
    focusTags: ['OpenCV', 'Computer Vision', 'Object Detection', 'OCR'],
  },
  {
    id: 'data',
    label: 'Data Analytics',
    headline: 'Data Analytics & Cloud Workflows',
    summary:
      'Cleaning, structuring, and analyzing datasets using Python, SQL, Pandas, NumPy, Excel, and Google Cloud data concepts.',
    focusTags: ['Python', 'SQL', 'Pandas', 'NumPy', 'Data Cleaning'],
  },
  {
    id: 'dev',
    label: 'Python & Web',
    headline: 'Python & Web Application Development',
    summary:
      'Applying structured problem-solving, Flask backends, debugging, and modern web technologies across full application workflows.',
    focusTags: ['Python', 'Flask', 'Git', 'GitHub'],
  },
];

export const FOCUS_STRIP = [
  'Python & SQL',
  'Computer Vision',
  'Machine Learning',
  'Data Analytics',
  'Web Development',
];

export const HIGHLIGHTS = [
  { target: 8.26, decimals: 2, suffix: '/10', label: 'B.Tech CGPA (2026)' },
  { target: 2, decimals: 0, pad: 2, suffix: '', label: 'Internships Completed' },
  { target: 3, decimals: 0, pad: 2, suffix: '', label: 'AI & Vision Projects' },
  { display: '1st', label: 'Web Dev Workshop Winner' },
];

export const SKILL_GROUPS = [
  {
    id: 'aiml',
    num: '01',
    title: 'AI & Machine Learning',
    description:
      'Model pipelines, facial biometric embeddings, object detection, and real-time image processing workflows.',
    wide: true,
    icon: 'cpu',
    items: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'OpenCV'],
  },
  {
    id: 'programming',
    num: '02',
    title: 'Programming',
    description: 'Core scripting, data querying, and application logic.',
    wide: false,
    icon: 'code',
    items: ['Python', 'SQL'],
  },
  {
    id: 'data',
    num: '03',
    title: 'Data Analytics',
    description: 'Transforming raw structured datasets into clean, analysis-ready insights.',
    wide: true,
    icon: 'chart',
    items: ['Pandas', 'NumPy', 'Microsoft Excel', 'Data Cleaning', 'Data Processing'],
  },
  {
    id: 'tools',
    num: '04',
    title: 'Developer Tools',
    description: 'Version control and interactive experimentation environments.',
    wide: false,
    icon: 'wrench',
    items: ['Git', 'GitHub', 'Jupyter Notebook'],
  },
];

// Cross-reference each skill with real projects or internships from the resume
export const SKILL_CONTEXT = {
  Python: {
    note: 'Primary language used across all 3 academic AI/CV projects and data workflows.',
    projects: ['secureface', 'vehicle', 'companion'],
    experience: ['gcloud'],
  },
  SQL: {
    note: 'Structured data querying and foundational database analysis.',
    projects: [],
    experience: ['gcloud'],
  },
  Pandas: {
    note: 'Structured dataset manipulation, exploration, and cleaning.',
    projects: [],
    experience: ['gcloud'],
  },
  NumPy: {
    note: 'Numerical computation supporting ML pipelines and image array processing.',
    projects: ['secureface', 'vehicle'],
    experience: ['gcloud'],
  },
  'Microsoft Excel': {
    note: 'Spreadsheet reporting and structured data review.',
    projects: [],
    experience: ['gcloud'],
  },
  'Data Cleaning': {
    note: 'Preparing raw structured datasets for reliable downstream analysis.',
    projects: ['vehicle'],
    experience: ['gcloud'],
  },
  'Data Processing': {
    note: 'Applied across cloud analytics training and video/biometric project inputs.',
    projects: ['secureface', 'vehicle', 'companion'],
    experience: ['gcloud'],
  },
  'Machine Learning': {
    note: 'Core foundation powering SecureFace biometric authentication and AI concepts.',
    projects: ['secureface', 'companion'],
    experience: [],
  },
  'Deep Learning': {
    note: 'Deep neural representations used in facial embedding generation.',
    projects: ['secureface'],
    experience: [],
  },
  'Computer Vision': {
    note: 'Applied to vehicle speed estimation, plate OCR, and facial expression processing.',
    projects: ['secureface', 'vehicle', 'companion'],
    experience: [],
  },
  OpenCV: {
    note: 'Frame-by-frame image/video processing and facial input extraction.',
    projects: ['vehicle', 'companion'],
    experience: [],
  },
  Git: {
    note: 'Version control workflow for academic builds and web development.',
    projects: ['secureface', 'vehicle', 'companion'],
    experience: ['corizo'],
  },
  GitHub: {
    note: 'Repository hosting and collaborative code tracking.',
    projects: ['secureface', 'vehicle', 'companion'],
    experience: ['corizo'],
  },
  'Jupyter Notebook': {
    note: 'Interactive prototyping, debugging, and data exploration.',
    projects: ['secureface', 'vehicle'],
    experience: ['gcloud'],
  },
};

export const SOFT_SKILLS = [
  'Problem Solving',
  'Analytical Thinking',
  'Communication',
  'Team Collaboration',
  'Adaptability',
  'Technical Troubleshooting',
];

export const EXPERIENCE = [
  {
    id: 'gcloud',
    role: 'Google Cloud Data Analytics Intern',
    org: 'Google Cloud & EduSkills',
    track: 'Data & Cloud Track',
    badge: 'Internship',
    summary:
      'Focused on structured data analysis, cloud-based data workflows, and practical data processing foundations.',
    bullets: [
      'Gained practical exposure to data analytics, data processing, and cloud-based technologies.',
      'Worked with data analysis concepts and developed understanding of cloud-based data workflows.',
      'Applied analytical and problem-solving skills to understand and process structured data.',
    ],
    tags: ['Data Analytics', 'Data Processing', 'Cloud Workflows', 'Structured Data'],
  },
  {
    id: 'corizo',
    role: 'Web Development Intern',
    org: 'Corizo',
    track: 'Web Development Track',
    badge: 'Internship',
    summary:
      'Built hands-on familiarity with modern web development, application concepts, and software project workflows.',
    bullets: [
      'Gained hands-on experience in web development and application development concepts.',
      'Worked with web technologies and applied programming and problem-solving skills to development tasks.',
      'Developed practical understanding of software development workflows and project requirements.',
    ],
    tags: ['Web Development', 'Application Concepts', 'Problem Solving', 'Workflows'],
  },
];

export const PROJECT_FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'biometrics', label: 'Biometrics & ML' },
  { id: 'cv', label: 'Computer Vision' },
  { id: 'nlp', label: 'NLP & Multi-Modal' },
];

export const PROJECTS = [
  {
    id: 'secureface',
    num: '01',
    filterGroup: 'biometrics',
    category: 'Biometrics · ML',
    visualLabel: 'EMBEDDING // AUTH',
    visualType: 'secure',
    title: 'SecureFace – Privacy-Preserving Facial Recognition',
    shortDesc:
      'Facial recognition application built with Python and DeepFace to generate biometric embeddings for authentication while prioritizing secure data handling.',
    bullets: [
      'Developed a facial recognition application using Python, DeepFace, and machine learning techniques.',
      'Processed facial data and generated biometric embeddings for authentication.',
      'Implemented secure biometric data processing concepts for privacy-focused facial recognition.',
      'Applied debugging, testing, and problem-solving techniques during application development.',
    ],
    cardTags: ['Python', 'DeepFace', 'Machine Learning'],
    tags: ['Python', 'DeepFace', 'Machine Learning', 'Biometrics'],
  },
  {
    id: 'vehicle',
    num: '02',
    filterGroup: 'cv',
    category: 'Computer Vision · OCR',
    visualLabel: 'CV // SPEED + OCR',
    visualType: 'vision',
    title: 'Vehicle Speed and Number Plate Detection System',
    shortDesc:
      'Python-based computer vision system processing image and video streams for vehicle detection, speed estimation, and OCR number plate extraction.',
    bullets: [
      'Developed a Python-based computer vision application for vehicle detection, speed estimation, and number plate recognition.',
      'Used OpenCV and object detection techniques to process image and video data.',
      'Applied OCR techniques to extract information from detected vehicle number plates.',
      'Performed data processing, debugging, and testing to improve application functionality.',
    ],
    cardTags: ['Python', 'OpenCV', 'Object Detection', 'OCR'],
    tags: ['Python', 'OpenCV', 'Object Detection', 'OCR'],
  },
  {
    id: 'companion',
    num: '03',
    filterGroup: 'nlp',
    category: 'NLP · Multi-Modal AI',
    visualLabel: 'NLP // MULTI-MODAL',
    visualType: 'nlp',
    title: 'AI-Based Mental Health Companion',
    shortDesc:
      'Multi-modal AI application concept combining text, facial expressions, and voice inputs using Flask, NLP sentiment analysis, and OpenCV.',
    bullets: [
      'Designed an AI-based application concept for processing text, facial expressions, and voice inputs.',
      'Used Python, Flask, NLP techniques, and OpenCV for processing multi-modal inputs.',
      'Applied sentiment analysis and conversational AI concepts to develop automated responses.',
      'Developed understanding of AI-based applications, natural language processing, and multi-modal data processing.',
    ],
    cardTags: ['Python', 'Flask', 'NLP', 'OpenCV'],
    tags: ['Python', 'Flask', 'NLP', 'OpenCV', 'Sentiment Analysis'],
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Technology – Computer Science, Artificial Intelligence and Machine Learning',
  institution: 'QIS College of Engineering and Technology',
  location: 'Ongole, Andhra Pradesh',
  year: 'Class of 2026',
  cgpa: '8.26 / 10',
};

export const CERTIFICATIONS = [
  { name: 'Google Cloud Data Analytics', issuer: 'EduSkills' },
  { name: 'Web Development Internship', issuer: 'Corizo' },
];

export const ACHIEVEMENTS = [
  {
    id: 'award',
    badge: 'Award',
    warm: true,
    year: '',
    title: 'Winner – Study Comrade Web Development Workshop',
    bullets: [
      'Won a web development workshop competition as part of a two-member team.',
      'Demonstrated teamwork, creativity, communication, and practical web development skills.',
    ],
  },
  {
    id: 'leadership',
    badge: 'Leadership',
    warm: false,
    year: '2023–2024',
    title: 'Vice President – Rotaract Club of QIS Infinity',
    bullets: [
      'Served as Vice President and contributed to planning and coordinating club activities and events.',
      'Developed leadership, communication, teamwork, and organizational skills.',
    ],
  },
];

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];
