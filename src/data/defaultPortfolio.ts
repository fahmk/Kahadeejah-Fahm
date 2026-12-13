import type { PortfolioData, SkillCategory } from '../types/portfolio';

export const CORE_INTERESTS: string[] = [
  'Artificial Intelligence',
  'Data Science',
  'Machine Learning',
  'Python Programming',
  'AI Automation',
  'Applied Cryptography',
  'Data Analytics',
  'Computational Technologies',
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming-data',
    title: 'Programming & Data',
    summary:
      'Writing structured Python scripts, manipulating tabular datasets, and building reproducible notebooks.',
    skills: [
      {
        id: 'python',
        name: 'Python',
        stage: 'practised',
        logoKey: 'python',
        focus: 'Core syntax, functions, data structures, and scripting exercises',
      },
      {
        id: 'pandas',
        name: 'Pandas',
        stage: 'practised',
        logoKey: 'pandas',
        focus: 'Loading CSV datasets, filtering rows, and inspecting missing values',
      },
      {
        id: 'numpy',
        name: 'NumPy',
        stage: 'practised',
        logoKey: 'numpy',
        focus: 'Numerical arrays and foundational mathematical operations',
      },
      {
        id: 'colab',
        name: 'Google Colab',
        stage: 'practised',
        logoKey: 'colab',
        focus: 'Cloud notebook experimentation and step-by-step code documentation',
      },
      {
        id: 'data-analysis',
        name: 'Data Analysis',
        stage: 'practised',
        logoKey: 'analytics',
        focus: 'Exploratory summaries, feature inspection, and pattern observation',
      },
      {
        id: 'data-viz',
        name: 'Data Visualisation',
        stage: 'learning',
        logoKey: 'dataviz',
        focus: 'Plotting distributions and model relationships clearly with Python libraries',
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    title: 'Artificial Intelligence',
    summary:
      'Understanding how predictive models learn from data and how AI workflows automate practical tasks.',
    skills: [
      {
        id: 'machine-learning',
        name: 'Machine Learning',
        stage: 'learning',
        logoKey: 'ml',
        focus: 'Supervised classification workflows, training splits, and evaluation basics',
      },
      {
        id: 'predictive-modelling',
        name: 'Predictive Modelling',
        stage: 'practised',
        logoKey: 'analytics',
        focus: 'Translating structured datasets into baseline prediction pipelines',
      },
      {
        id: 'ai-fundamentals',
        name: 'AI Fundamentals',
        stage: 'practised',
        logoKey: 'ai',
        focus: 'Core concepts across intelligent systems, reasoning, and model behaviour',
      },
      {
        id: 'ai-automation',
        name: 'AI Automation',
        stage: 'learning',
        logoKey: 'automation',
        focus: 'Designing repeatable workflows that connect prompts, logic, and tools',
      },
    ],
  },
  {
    id: 'computing-security',
    title: 'Computing & Security',
    summary:
      'Exploring how information is protected, encoded, versioned, and verified at the computational level.',
    skills: [
      {
        id: 'applied-cryptography',
        name: 'Applied Cryptography',
        stage: 'learning',
        logoKey: 'cryptography',
        focus: 'Translating mathematical security principles into working code exercises',
      },
      {
        id: 'encryption-decryption',
        name: 'Encryption and Decryption',
        stage: 'practised',
        logoKey: 'cryptography',
        focus: 'Implementing reversible cipher routines and verifying round-trip output',
      },
      {
        id: 'cryptographic-fundamentals',
        name: 'Cryptographic Fundamentals',
        stage: 'learning',
        logoKey: 'cryptography',
        focus: 'Symmetric vs asymmetric concepts, key exchange, and hashing logic',
      },
      {
        id: 'computing-fundamentals',
        name: 'Computing Fundamentals',
        stage: 'practised',
        logoKey: 'computing',
        focus: 'Algorithmic thinking, version control with GitHub, and problem-solving',
      },
    ],
  },
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    aboutImage: '/src/assets/images/about_portrait_frame_1797078611234.jpg',
    aboutSecondaryImage: '/src/assets/images/about_studio_workspace_1797078030648.jpg',
    githubUrl: '',
    email: '',
    linkedinUrl: 'https://www.linkedin.com/in/khadeejah-fahm-988140247',
  },
  projects: [
    {
      id: 'diabetes-prediction-model',
      title: 'Diabetes Prediction Model',
      category: 'Data Science / Machine Learning',
      description:
        'A practical learning project exploring the use of Python and machine learning concepts to analyse a diabetes dataset and develop a predictive model.',
      technologies: ['Python', 'Pandas', 'NumPy', 'Google Colab'],
      image: '/src/assets/images/project_diabetes_dashboard_1797078614246.jpg',
      secondaryImage: '/src/assets/images/project_diabetes_ml_1797078027722.jpg',
      visualType: 'concept',
      contribution:
        'Handled dataset loading, exploratory inspection, feature preparation, and structured model experimentation inside Google Colab to understand end-to-end predictive workflows.',
      githubUrl: '',
      status: 'Practical Learning Project',
      highlights: [
        'Loaded and inspected structured tabular data using Pandas and NumPy.',
        'Practised separating input features and target labels for supervised prediction.',
        'Documented each analytical step cleanly inside an interactive Google Colab notebook.',
      ],
    },
    {
      id: 'outbreak-sentinel',
      title: 'Outbreak Sentinel',
      category: 'AI / Blockchain / Technology Concept',
      description:
        'A conceptual project exploring how artificial intelligence and blockchain technology could support disease outbreak prediction and early warning systems.',
      technologies: [
        'Artificial Intelligence Concepts',
        'Blockchain Architecture',
        'Early Warning Systems',
        'Systems Thinking',
      ],
      image: '/src/assets/images/project_outbreak_dashboard_1797078612326.jpg',
      secondaryImage: '/src/assets/images/project_outbreak_sentinel_1797078029506.jpg',
      visualType: 'concept',
      contribution:
        'Formulated the conceptual architecture examining how predictive AI signal detection can pair with tamper-evident blockchain logging to improve transparency and early-alert coordination.',
      githubUrl: '',
      status: 'Concept & Architecture Exploration',
      highlights: [
        'Mapped how anomaly-detection models could flag unusual trend signals early.',
        'Explored decentralized ledger concepts for verifiable, auditable alert records.',
        'Evaluated system design trade-offs around data integrity, privacy, and interoperability.',
      ],
    },
    {
      id: 'applied-cryptography',
      title: 'Applied Cryptography',
      category: 'Computing / Cybersecurity',
      description:
        'An ongoing practical learning journey exploring cryptographic principles, encryption, decryption, cryptographic keys and implementation through programming exercises.',
      technologies: [
        'Python',
        'Encryption & Decryption',
        'Cryptographic Keys',
        'Security Fundamentals',
      ],
      image: '/src/assets/images/project_applied_crypto_1797078031614.jpg',
      visualType: 'concept',
      contribution:
        'Writing and testing hands-on programming exercises to see how plaintext transforms into ciphertext, how keys govern access, and why careful implementation matters in computing.',
      githubUrl: '',
      status: 'Ongoing Practical Journey',
      highlights: [
        'Built small Python scripts to trace character-level and block-level transformations.',
        'Investigated how symmetric and asymmetric key concepts differ in practice.',
        'Continuously documenting lessons learned on key handling and data confidentiality.',
      ],
    },
  ],
  certifications: [
    {
      id: 'cert-threshold-prompt-engineering',
      courseName: 'AI Prompt Engineering',
      provider: 'Threshold Digital Campus',
      issuerKey: 'threshold',
      completionDate: 'September 2026',
      credentialId: '',
      credentialUrl: '',
      image: '',
      skillsAcquired: ['AI Prompt Engineering', 'Structured Prompting', 'AI Workflows'],
    },
    {
      id: 'cert-awibi-alumni',
      courseName: 'Alumni',
      provider: 'Awibi Medtech',
      issuerKey: 'awibi',
      completionDate: 'March 2026',
      credentialId: '',
      credentialUrl: '',
      image: '',
      skillsAcquired: ['Technology Community', 'Innovation & Collaboration'],
    },
    {
      id: 'cert-hashgraph-developer',
      courseName: 'Attendance – Hashgraph Developer',
      provider: 'The Hashgraph Association',
      issuerKey: 'hashgraph',
      completionDate: 'August 2025',
      credentialId: '1183a692-29b1-49a8-a773-4046f9fa1f7c',
      credentialUrl: '',
      image: '',
      skillsAcquired: ['Hashgraph Fundamentals', 'Distributed Ledger Concepts'],
    },
  ],
  learningJourney: [
    {
      id: 'lj-python',
      date: 'Ongoing · Foundation',
      area: 'Python Programming',
      title: 'Building Fluency in Python Problem-Solving',
      notes:
        'Practising clean functions, loops, dictionaries, and modular script organisation to turn small ideas into working code.',
      exercise: 'Writing reusable helper functions and small CLI exercises from scratch.',
    },
    {
      id: 'lj-data',
      date: 'Ongoing · Data',
      area: 'Data Analysis',
      title: 'Exploring Tabular Datasets with Pandas & NumPy',
      notes:
        'Learning how to inspect raw data carefully, handle missing entries, and ask meaningful analytical questions before modelling.',
      exercise: 'Structured exploratory analysis notebooks in Google Colab.',
    },
    {
      id: 'lj-ml',
      date: 'Ongoing · AI & ML',
      area: 'Machine Learning',
      title: 'Understanding Predictive Workflows & Evaluation',
      notes:
        'Studying how training and test splits work, why feature selection matters, and how models behave on real datasets.',
      exercise: 'End-to-end diabetes dataset exploration and baseline predictive model.',
    },
    {
      id: 'lj-crypto',
      date: 'Ongoing · Security',
      area: 'Applied Cryptography',
      title: 'Implementing Encryption, Decryption & Key Logic',
      notes:
        'Bridging theoretical security principles with code by writing small encryption-decryption exercises and examining key structure.',
      exercise: 'Hands-on cipher implementation and round-trip verification scripts.',
    },
    {
      id: 'lj-automation',
      date: 'Ongoing · Automation',
      area: 'AI Tools & Automation',
      title: 'Experimenting with AI-Assisted Workflows',
      notes:
        'Exploring how structured prompting, scripts, and automation tools can reduce repetitive manual tasks thoughtfully.',
      exercise: 'Designing repeatable workflow prototypes for information synthesis.',
    },
    {
      id: 'lj-experiments',
      date: 'Ongoing · Innovation',
      area: 'Practical Experiments',
      title: 'Connecting Emerging Concepts Through Systems Thinking',
      notes:
        'Reading, sketching architecture concepts like Outbreak Sentinel, and testing new computational ideas step by step.',
      exercise: 'Architectural concept notes combining AI prediction and ledger integrity.',
    },
  ],
};
