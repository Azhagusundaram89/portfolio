/**
 * Verified portfolio data sourced from AZHAGUSUNDARAM_A(2025).pdf
 * and confirmed user preferences (Data Engineering primary focus + Cloud CI/CD).
 */
export const PERSONAL_INFO = {
  name: 'AZHAGUSUNDARAM A.',
  shortName: 'Azhagusundaram',
  initials: 'AA',
  role: 'Data Engineer & Python Developer',
  focusAreas: [
    'Data Engineering',
    'Python & FastAPI',
    'SQL & ETL Pipelines',
    'CI/CD & Cloud Automation',
    'AI / Machine Learning',
  ],
  headline: 'Building Intelligent Solutions with Python & AI.',
  subheadline:
    "I'm a Computer Science graduate focused on Data Engineering, Python backend systems, SQL pipelines, AI/ML workflows, and Cloud CI/CD Automation—building reliable, practical software solutions.",
  availability: 'Open to Data Engineer & Python Roles · Chennai, India',
  location: 'Chennai, Tamil Nadu, India',
  preferredLocation: 'Chennai, India',
  email: 'azhagusundaram89@gmail.com',
  phone: '7604906341',
  resumePath: '/resume/AZHAGUSUNDARAM_A(2025).pdf',
  resumeFileName: 'AZHAGUSUNDARAM_A(2025).pdf',
  profileImage: '/images/profile.jpg',
  socials: {
    github: 'https://github.com/Azhagusundaram89',
    linkedin: 'https://linkedin.com/in/azhagu-sundaram-a-8a7538270',
  },
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const ABOUT_CONTENT = {
  summary:
    'Computer Science graduate (B.E. CSE, 2025) specializing in Data Engineering and Python backend development, with hands-on experience in SQL, REST APIs, data extraction pipelines, debugging, and Pytest testing. Currently working as a Python Developer Intern at Cloud ECS Infotech, building FastAPI services and AI-assisted data-processing modules.',
  mindset:
    'With Data Engineering as my primary career focus, I enjoy turning raw unstructured files, logs, and datasets into clean, structured, queryable outputs—while automating cloud and CI/CD workflows for dependable execution.',
};

export const SKILL_GROUPS = [
  {
    category: 'Data Engineering & Analytics',
    skills: [
      'SQL',
      'Pandas',
      'NumPy',
      'ETL Pipelines',
      'Data Cleaning',
      'CSV & Excel Processing',
    ],
  },
  {
    category: 'Backend & Databases',
    skills: ['Python', 'FastAPI', 'REST APIs', 'MySQL', 'SQLite', 'Requests'],
  },
  {
    category: 'Cloud & CI/CD Automation',
    skills: [
      'GitHub Actions',
      'AWS EventBridge Scheduler',
      'CI/CD Concepts',
      'Scheduled Automation',
      'API Integration',
    ],
  },
  {
    category: 'AI & Machine Learning',
    skills: [
      'Scikit-learn',
      'Random Forest',
      'Decision Tree',
      'Matplotlib',
      'Seaborn',
    ],
  },
  {
    category: 'Computer Vision & Speech AI',
    skills: [
      'OpenCV',
      'YOLOv8',
      'Ultralytics',
      'RapidOCR',
      'TrOCR',
      'Faster Whisper',
    ],
  },
  {
    category: 'Developer Tools & Testing',
    skills: ['Git', 'GitHub', 'Pytest', 'Postman', 'Jupyter Notebook'],
  },
];

export const PROJECTS = [
  {
    id: 'ai-doc-processing',
    title: 'AI-Powered Document Processing & Data Extraction Platform',
    status: 'Completed',
    category: 'Data Engineering',
    description:
      'Built a modular Python and FastAPI backend platform that transforms unstructured audio, scanned documents, and web sources into structured JSON and Excel datasets.',
    highlights: [
      'Automated speech-to-text ingestion using Faster Whisper and Distil Whisper',
      'Implemented multi-engine OCR extraction pipelines with OpenCV, RapidOCR, and TrOCR',
      'Designed reusable REST APIs with web scraping, error handling, and Excel export',
    ],
    technologies: [
      'Python',
      'FastAPI',
      'SQL',
      'OpenCV',
      'Faster Whisper',
      'RapidOCR',
      'TrOCR',
      'Requests',
    ],
    githubUrl: null,
    repoNote: 'Office Project · Private Repository',
    liveUrl: null,
    screenshot: '/images/projects/doc-extraction.jpg',
  },
  {
    id: 'mobile-data-analysis',
    title: 'Mobile Data Analysis — SQL & Python Pipeline',
    status: 'Completed',
    category: 'Data Engineering',
    description:
      'Structured data engineering and analytical workflow combining relational MySQL querying with Python-based data exploration to uncover pricing and customer rating trends.',
    highlights: [
      'Cleaned and queried structured product records using MySQL and SQL aggregations',
      'Performed exploratory data analysis and transformation in Jupyter Notebook with Python',
      'Maintained clean, reproducible analytical scripts under Git version control',
    ],
    technologies: ['Python', 'SQL', 'MySQL', 'Data Cleaning', 'Jupyter Notebook', 'GitHub'],
    githubUrl: 'https://github.com/Azhagusundaram89/flipkart-sql-analysis',
    liveUrl: null,
    screenshot: '/images/projects/mobile-sql-analysis.jpg',
  },
  {
    id: 'cicd-deploy-email-notifier',
    title: 'Automated CI/CD Deployment & Email Notification Pipeline',
    status: 'Completed',
    category: 'Cloud & CI/CD',
    description:
      'Implemented an automated GitHub Actions CI/CD workflow triggered on pushes to the main branch to verify builds, deploy automatically, and dispatch detailed email status notifications.',
    highlights: [
      'Automated build and deployment pipeline triggered directly on main branch pushes',
      'Collected commit message, deployed branch, commit SHA, and changed files metadata',
      'Configured automated email notifications delivering full deployment summaries',
    ],
    technologies: [
      'GitHub Actions',
      'CI/CD Automation',
      'SMTP Email Alerts',
      'Git Diff',
    ],
    githubUrl: null,
    repoNote: 'Office Project · Private Repository',
    liveUrl: null,
    screenshot: '/images/projects/cicd-email-pipeline.jpg',
  },
  {
    id: 'cicd-live-server-automation',
    title: 'CI/CD Live Server Automation',
    status: 'In Progress',
    category: 'Cloud & CI/CD',
    description:
      'Active cloud automation project designing scheduled server start/stop orchestration and CI/CD workflow triggers to streamline environment management and reduce idle compute.',
    highlights: [
      'Configuring time-based server lifecycle schedules via AWS EventBridge Scheduler',
      'Integrating automated start/stop triggers into structured CI/CD operational workflows',
      'Currently in active development and iterative testing',
    ],
    technologies: [
      'AWS EventBridge Scheduler',
      'CI/CD Automation',
      'Cloud Scheduling',
      'Python',
    ],
    githubUrl: null,
    repoNote: 'Office Project · Active Development (Private Repo)',
    liveUrl: null,
    screenshot: '/images/projects/cicd-automation.jpg',
  },
  {
    id: 'chronic-disease-prediction',
    title: 'Chronic Disease Prediction — ML Classifier Model',
    status: 'Completed',
    category: 'Machine Learning',
    description:
      'End-to-end supervised machine learning pipeline engineered for healthcare classification, covering missing-value imputation, class-imbalance handling, and hyperparameter tuning.',
    highlights: [
      'Preprocessed medical datasets with Pandas and NumPy to resolve imbalance and nulls',
      'Benchmarked Decision Tree and Random Forest classification algorithms',
      'Achieved 98% accuracy and a 0.98 AUC score using a tuned Random Forest model',
    ],
    technologies: [
      'Python',
      'Pandas',
      'NumPy',
      'Scikit-learn',
      'Random Forest',
      'Matplotlib',
      'Seaborn',
    ],
    githubUrl:
      'https://github.com/Azhagusundaram89/Chronic-Disease-Prediction-Machine-Learning-Classification',
    liveUrl: null,
    screenshot: '/images/projects/chronic-disease-ml.jpg',
  },
  {
    id: 'hand-keypoint-yolov8',
    title: 'Human Hand Keypoint Detection using YOLOv8',
    status: 'Completed',
    category: 'Computer Vision',
    description:
      'Real-time computer vision pipeline built on Ultralytics YOLOv8 to detect and track human hand pose landmarks from custom-annotated image datasets.',
    highlights: [
      'Prepared and formatted a custom hand-landmark dataset for pose estimation',
      'Trained and fine-tuned a YOLOv8 pose model using Ultralytics and OpenCV',
      'Delivered real-time inference for accurate hand keypoint localization',
    ],
    technologies: ['Python', 'YOLOv8', 'OpenCV', 'Ultralytics', 'Computer Vision'],
    githubUrl: 'https://github.com/Azhagusundaram89/HumanHandDetection-YOLOv8/tree/main',
    liveUrl: null,
    screenshot: '/images/projects/hand-keypoint-yolov8.jpg',
  },
];

export const EXPERIENCE = [
  {
    role: 'Python Developer Intern',
    company: 'Cloud ECS Infotech',
    period: '07/2026 – Present',
    location: 'Chennai, India',
    responsibilities: [
      'Developed and tested REST APIs using Python and FastAPI for backend applications.',
      'Used SQL, Git, Postman, and Pytest for development, debugging, and API testing.',
      'Worked on data-processing and AI-based application modules involving OCR and Speech-to-Text.',
    ],
  },
];

export const EDUCATION = [
  {
    degree: 'B.E. Computer Science and Engineering',
    institution: 'Mahendra Institute of Engineering and Technology, Namakkal',
    period: '2021 – 2025',
    grade: 'CGPA: 7.88',
  },
  {
    degree: 'Higher Secondary Education (Bio-Science)',
    institution: 'Bharatha Madha R.C Higher Secondary School, Naduvalur',
    period: '2020 – 2021',
    grade: '88%',
  },
  {
    degree: 'Secondary School Education',
    institution: 'Bharatha Madha R.C Higher Secondary School, Naduvalur',
    period: '2018 – 2019',
    grade: '85%',
  },
];
