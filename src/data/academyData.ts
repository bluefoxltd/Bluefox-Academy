export interface CourseModule {
  moduleNumber: string;
  title: string;
  hours: string;
  topics: string[];
}

export interface BatchSchedule {
  branch: 'Itahari Head Office' | 'Dharan Branch' | 'Live Online';
  startDate: string;
  days: string;
  timeSlot: string;
  mode: string;
  seatsLeft: number;
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  category:
    | 'Software & Web Development'
    | 'Data Science & AI'
    | 'Cloud & Cybersecurity'
    | 'Mobile App Development'
    | 'UI/UX & Creative Design'
    | 'Digital Marketing'
    | 'Accounting & Foundation IT';
  trainingDuration: string;
  internshipDuration: string;
  totalHours: string;
  liveProjectsCount: number;
  rating: string;
  reviewsCount: number;
  learnersTrained: string;
  level: string;
  deliveryModes: string;
  tagline: string;
  overview: string;
  internshipProjectTitle: string;
  internshipDeliverables: string[];
  toolsCovered: string[];
  careerRoles: string[];
  accentColor: string;
  iconKey: string;
  bannerImage: string;
  logoImage: string;
  modules: CourseModule[];
  upcomingBatches: BatchSchedule[];
}

export interface BranchInfo {
  id: 'itahari' | 'dharan';
  type: 'Head Office' | 'Branch Office';
  city: string;
  title: string;
  phoneDisplay: string;
  phoneDial: string;
  whatsappNumber: string;
  address: string;
  landmark: string;
  hours: string;
  email: string;
  cityIcon: string;
  facilities: string[];
  mapCoordinatesLabel: string;
}

export interface TrendingLogoItem {
  name: string;
  image: string;
  courseId: string;
}

export const ACADEMY_CONFIG = {
  name: 'Blue Fox Academy',
  established: 'EST 2023',
  motto: "Today's Learners, Tomorrow's Leaders",
  logoUrl: '/Blue Fox Academy Logo.svg',
  fallbackLogoUrl: '/assets/aistudio/Blue_Fox_Academy_Logo_17999dc2.svg',
  countryCode: '+977',
  whatsappEnquiryRaw: '9779702755605',
  whatsappEnquiryDisplay: '+977-9702755605',
  facebookUrl: 'https://www.facebook.com/bluefoxedu',
  instagramUrl: 'https://www.instagram.com/bluefoxedu/',
  email: 'info@bluefoxacademy.edu.np',
  heroHeadline: 'Practical IT Training & Supervised Internship After Training Complete',
  heroSubheadline:
    'Trainers from leading IT companies providing practical training with real-time projects and guaranteed internship after training completion at our Itahari Head Office and Dharan Branch.',
  heroHighlights: [
    'Real-world projects, practical expertise & guaranteed internship after training complete',
    '100% hands-on lab sessions guided by senior software engineers & specialists',
    'Class Time: 9:30 AM – 5:00 PM (Sunday to Friday) at Itahari, Dharan & Live Online',
    'Dual Certification: Course Completion Certificate + Verified Internship Certificate',
  ],
};

// Exact 35 Trending Courses in the 7x5 order from https://www.fita.in/ and user screenshot
export const TRENDING_COURSE_LOGOS: TrendingLogoItem[] = [
  // Row 1
  { name: 'Java', image: '/assets/fita/java.png', courseId: 'java-spring-boot-full-stack' },
  { name: 'Python', image: '/assets/fita/Python.webp', courseId: 'python-full-stack-django' },
  { name: 'Full Stack', image: '/assets/fita/Full-Stack.webp', courseId: 'mern-full-stack' },
  { name: 'Artificial Intelligence', image: '/assets/fita/Artificial-Intelligence.webp', courseId: 'artificial-intelligence' },
  { name: 'Data Science', image: '/assets/fita/data-science.png', courseId: 'data-science-ai-ml' },
  { name: 'Data Analytics', image: '/assets/fita/Data-Analytics-1.webp', courseId: 'data-analytics' },
  { name: 'Power BI', image: '/assets/fita/Power-BI.webp', courseId: 'power-bi-analytics' },
  // Row 2
  { name: 'UI/UX', image: '/assets/fita/UI-UX.png', courseId: 'ui-ux-graphic-design' },
  { name: 'Digital Marketing', image: '/assets/fita/Digital-Marketing.png', courseId: 'digital-marketing-seo' },
  { name: 'AWS', image: '/assets/fita/aws.png', courseId: 'aws-cloud-devops' },
  { name: 'DevOps', image: '/assets/fita/DevOps.png', courseId: 'aws-cloud-devops' },
  { name: 'Microsoft Azure', image: '/assets/fita/microsoft-azure.png', courseId: 'aws-cloud-devops' },
  { name: 'Salesforce', image: '/assets/fita/Salesforce.png', courseId: 'aws-cloud-devops' },
  { name: 'CCNA', image: '/assets/fita/CCNA.png', courseId: 'ethical-hacking-cybersecurity' },
  // Row 3
  { name: 'Software Testing', image: '/assets/fita/Software-Testing.webp', courseId: 'qa-software-testing' },
  { name: 'Selenium', image: '/assets/fita/Selenium.webp', courseId: 'selenium-automation' },
  { name: 'Cyber Security', image: '/assets/fita/Cyber-Security.webp', courseId: 'ethical-hacking-cybersecurity' },
  { name: 'Ethical Hacking', image: '/assets/fita/Ethical-Hacking.png', courseId: 'ethical-hacking-cybersecurity' },
  { name: 'Spoken English', image: '/assets/fita/Spoken-English-1.webp', courseId: 'accounting-tally-office-it' },
  { name: 'IELTS', image: '/assets/fita/IELTS-Course-1.webp', courseId: 'accounting-tally-office-it' },
  { name: 'German', image: '/assets/fita/German.webp', courseId: 'accounting-tally-office-it' },
  // Row 4
  { name: 'RPA', image: '/assets/fita/RPA.webp', courseId: 'qa-software-testing' },
  { name: 'AngularJS', image: '/assets/fita/angularjs.png', courseId: 'mern-full-stack' },
  { name: 'React', image: '/assets/fita/react.png', courseId: 'mern-full-stack' },
  { name: 'Node JS', image: '/assets/fita/nodejs.png', courseId: 'mern-full-stack' },
  { name: 'MEAN Stack', image: '/assets/fita/MEAN.webp', courseId: 'mern-full-stack' },
  { name: 'MERN Stack', image: '/assets/fita/MERN.webp', courseId: 'mern-full-stack' },
  { name: 'Excel', image: '/assets/fita/excel-logo.png', courseId: 'accounting-tally-office-it' },
  // Row 5
  { name: 'Flutter', image: '/assets/fita/flutter.webp', courseId: 'flutter-mobile-app' },
  { name: 'Gen AI', image: '/assets/fita/Gen-AI.webp', courseId: 'generative-ai' },
  { name: 'Swift', image: '/assets/fita/swift-developer.webp', courseId: 'flutter-mobile-app' },
  { name: 'Android', image: '/assets/fita/android.webp', courseId: 'flutter-mobile-app' },
  { name: 'Data Engineering', image: '/assets/fita/Data-Engineering.webp', courseId: 'data-engineering' },
  { name: 'GST', image: '/assets/fita/GST.webp', courseId: 'accounting-tally-office-it' },
  { name: 'Tally', image: '/assets/fita/Tally.webp', courseId: 'accounting-tally-office-it' },
];

export const BRANCHES: BranchInfo[] = [
  {
    id: 'itahari',
    type: 'Head Office',
    city: 'Itahari',
    title: 'Itahari Head Office',
    phoneDisplay: '+977 9802755605',
    phoneDial: '+9779802755605',
    whatsappNumber: '+977-9702755605',
    address: 'Itahari-6, Sky Plaza, 2nd Floor, Nepal',
    landmark: 'Sky Plaza Building, 2nd Floor, Itahari-6, Sunsari, Koshi Province, Nepal',
    hours: 'Sunday – Friday · 9:30 AM – 5:00 PM',
    email: 'itahari@bluefoxacademy.edu.np',
    cityIcon: '/assets/fita/Chennai.webp',
    facilities: [
      'High-speed fiber coding labs with modern workstations',
      'Dedicated In-House Software Internship & Capstone Project Bay',
      '1-on-1 code review rooms & practical mentorship pods',
      'Backup power & air-conditioned smart classrooms',
    ],
    mapCoordinatesLabel: 'Itahari-6, Sky Plaza, 2nd Floor',
  },
  {
    id: 'dharan',
    type: 'Branch Office',
    city: 'Dharan',
    title: 'Dharan Branch',
    phoneDisplay: '+977 9802755606',
    phoneDial: '+9779802755606',
    whatsappNumber: '+977-9702755605',
    address: 'Dharan 15 Sadan Road / Everest Line, Meru Complex',
    landmark: 'Meru Complex, Sadan Road / Everest Line, Dharan-15, Sunsari, Nepal',
    hours: 'Sunday – Friday · 9:30 AM – 5:00 PM',
    email: 'dharan@bluefoxacademy.edu.np',
    cityIcon: '/assets/fita/Coimbatore.webp',
    facilities: [
      'Modern practical computer labs & interactive projector suites',
      'Supervised live project & internship workspace after training completion',
      'Small batch sizes for focused 1-on-1 personal mentorship',
      'Class schedule: 9:30 AM – 5:00 PM (Sunday to Friday)',
    ],
    mapCoordinatesLabel: 'Dharan 15 Sadan Road / Everest Line, Meru Complex',
  },
];

export function buildWhatsAppUrl(params: {
  actionType?:
    | 'Course Enquiry'
    | 'Course Enrollment'
    | 'Internship Application'
    | 'Branch Visit'
    | 'Syllabus Request'
    | 'General Contact';
  courseName?: string;
  studentName?: string;
  phone?: string;
  email?: string;
  branch?: string;
  mode?: string;
  message?: string;
}): string {
  const lines: string[] = [
    `Hello Blue Fox Academy Team!`,
    `I would like to connect regarding *${params.actionType || 'Course Enquiry & Enrollment'}*.`,
  ];

  if (params.courseName) {
    lines.push(`• Course / Track: *${params.courseName}*`);
  }
  if (params.studentName) {
    lines.push(`• Full Name: ${params.studentName}`);
  }
  if (params.phone) {
    const cleanPhone = params.phone.startsWith('+977')
      ? params.phone
      : `+977 ${params.phone}`;
    lines.push(`• Contact Number: ${cleanPhone}`);
  }
  if (params.email) {
    lines.push(`• Email: ${params.email}`);
  }
  if (params.branch) {
    lines.push(`• Preferred Campus: ${params.branch}`);
  }
  if (params.mode) {
    lines.push(`• Training Mode: ${params.mode}`);
  }
  if (params.message) {
    lines.push(`• Note: ${params.message}`);
  }

  lines.push(`Please share the batch timings, fee structure, and post-training internship details.`);

  const encoded = encodeURIComponent(lines.join('\n'));
  return `https://wa.me/${ACADEMY_CONFIG.whatsappEnquiryRaw}?text=${encoded}`;
}

export function triggerWhatsAppRedirect(url: string): void {
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.target = '_blank';
  anchor.rel = 'noopener noreferrer';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
}

export const COURSE_CATEGORIES = [
  'All Courses',
  'Software & Web Development',
  'Data Science & AI',
  'Cloud & Cybersecurity',
  'Mobile App Development',
  'UI/UX & Creative Design',
  'Digital Marketing',
  'Accounting & Foundation IT',
] as const;

export const COURSES: Course[] = [
  {
    id: 'generative-ai',
    slug: 'generative-ai-course',
    title: 'Generative AI Course with Internship in Itahari & Dharan',
    shortTitle: 'Generative AI Course',
    category: 'Data Science & AI',
    trainingDuration: '2.5 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '140+ Hours',
    liveProjectsCount: 5,
    rating: '5.0',
    reviewsCount: 4633,
    learnersTrained: '1,400+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Master LLMs, Prompt Engineering, LangChain, Vector Databases, RAG Pipelines, and AI Agent development followed by a real-time AI internship.',
    overview:
      'Designed on FITA Academy’s flagship Generative AI curriculum, this practical program teaches you how to build, fine-tune, and deploy production LLM applications, Retrieval-Augmented Generation (RAG) assistants, and autonomous AI agents with Python, followed by a supervised internship after training completes.',
    internshipProjectTitle: 'Enterprise Document RAG Assistant & Multi-Agent Workflow Automation',
    internshipDeliverables: [
      'Production RAG pipeline with vector embeddings and semantic retrieval',
      'FastAPI & React streaming AI interface with evaluation guardrails',
      'GitHub deployment and post-training Internship Completion Certificate',
    ],
    toolsCovered: ['Python', 'LangChain', 'OpenAI / Gemini APIs', 'Vector DBs', 'FastAPI', 'PyTorch', 'HuggingFace'],
    careerRoles: ['Generative AI Engineer', 'AI Application Developer', 'LLM Prompt & RAG Engineer'],
    accentColor: '#0077FF',
    iconKey: 'brain',
    bannerImage: '/assets/fita/Generative-AI.webp',
    logoImage: '/assets/fita/Gen-AI.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Python for AI, Deep Learning & Transformer Foundations',
        hours: '30 Hours',
        topics: [
          'Python programming, NumPy, Pandas, and neural network fundamentals',
          'Attention mechanisms, Transformer architectures, tokenization & embeddings',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Prompt Engineering, RAG Pipelines & Vector Databases',
        hours: '36 Hours',
        topics: [
          'Zero-shot, few-shot, Chain-of-Thought, and structured JSON output prompting',
          'Building Retrieval-Augmented Generation (RAG) with LangChain, Chroma & Pinecone',
        ],
      },
      {
        moduleNumber: 'Module 03',
        title: 'Agentic AI Workflows & Post-Training Live Internship',
        hours: '60 Hours',
        topics: [
          'Tool calling, multi-agent orchestration, and FastAPI microservice deployment',
          '6-week supervised post-training internship building a live AI product',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:30 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '11:30 AM – 1:30 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'artificial-intelligence',
    slug: 'artificial-intelligence-course',
    title: 'Artificial Intelligence Course with Internship in Itahari & Dharan',
    shortTitle: 'Artificial Intelligence Course',
    category: 'Data Science & AI',
    trainingDuration: '3 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '150+ Hours',
    liveProjectsCount: 6,
    rating: '5.0',
    reviewsCount: 3890,
    learnersTrained: '1,180+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Master Machine Learning, Deep Learning, Computer Vision, NLP, and Neural Networks with guaranteed internship after training.',
    overview:
      'Learn end-to-end Artificial Intelligence engineering using Python, Scikit-Learn, TensorFlow, PyTorch, OpenCV, and Natural Language Processing. After completing your training modules, join our supervised internship bay to deploy real AI models.',
    internshipProjectTitle: 'Computer Vision Quality Inspection & NLP Customer Intelligence Engine',
    internshipDeliverables: [
      'Trained CNN & Transformer models with high accuracy benchmarks',
      'Deployed REST API endpoint and real-time analytics dashboard',
      'Dual Training + Post-Training Internship Experience Certificate',
    ],
    toolsCovered: ['Python', 'TensorFlow', 'PyTorch', 'Scikit-Learn', 'OpenCV', 'NLP', 'FastAPI'],
    careerRoles: ['AI Engineer', 'Machine Learning Engineer', 'Computer Vision Engineer'],
    accentColor: '#0077FF',
    iconKey: 'brain',
    bannerImage: '/assets/fita/artificial-intelligence.webp',
    logoImage: '/assets/fita/Artificial-Intelligence.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Python, Linear Algebra & Applied Statistics for AI',
        hours: '32 Hours',
        topics: [
          'Python data structures, NumPy matrices, Pandas, and probability distributions',
          'Exploratory data analysis, feature engineering, and data visualization',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Supervised & Unsupervised Machine Learning',
        hours: '40 Hours',
        topics: [
          'Regression, Decision Trees, Random Forests, XGBoost, SVM & Clustering',
          'Model validation, hyperparameter tuning, and pipeline automation',
        ],
      },
      {
        moduleNumber: 'Module 03',
        title: 'Deep Learning, Computer Vision, NLP & Post-Training Internship',
        hours: '78 Hours',
        topics: [
          'CNNs for image detection, RNNs/Transformers for NLP, and cloud deployment',
          'Supervised 6-week AI internship project after training completion',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '10:00 AM – 12:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Monday',
        days: 'Sun – Fri',
        timeSlot: '2:00 PM – 4:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'mern-full-stack',
    slug: 'mern-stack-training-internship',
    title: 'Full Stack Developer Course (MERN Stack) with Internship',
    shortTitle: 'Full Stack Developer Course',
    category: 'Software & Web Development',
    trainingDuration: '3 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '150+ Hours',
    liveProjectsCount: 5,
    rating: '5.0',
    reviewsCount: 5412,
    learnersTrained: '1,650+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Master MongoDB, Express.js, React 19, TypeScript, and Node.js with a guaranteed 6-week internship after training complete.',
    overview:
      'Designed on FITA Academy’s industry-driven full-stack syllabus, this intensive program takes you from modern HTML5/Tailwind CSS and JavaScript ES2025 to full-scale React single-page architectures, REST APIs with Node.js & Express, and cloud deployment, followed by a supervised internship after training completes.',
    internshipProjectTitle: 'Multi-Vendor E-Commerce & Digital Payment SaaS Platform (eSewa / Khalti API Ready)',
    internshipDeliverables: [
      'Role-based JWT authentication & secure customer/admin dashboards',
      'Full RESTful backend architecture with MongoDB aggregation pipelines',
      'Git/GitHub pull-request workflow, code reviews, and CI/CD cloud deployment',
      'Verified Training + Post-Training Internship Experience Certificate',
    ],
    toolsCovered: ['React 19', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Git & GitHub', 'Docker', 'Postman'],
    careerRoles: ['Full Stack Web Developer', 'React Frontend Engineer', 'Node.js Backend Developer'],
    accentColor: '#0077FF',
    iconKey: 'code',
    bannerImage: '/assets/fita/full-stack-developer.webp',
    logoImage: '/assets/fita/Full-Stack.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Modern Frontend Engineering & Responsive Architecture',
        hours: '28 Hours',
        topics: [
          'Semantic HTML5, CSS Grid, Flexbox, and Tailwind CSS architecture',
          'JavaScript ES6+ deep dive: Closures, Promises, Async/Await, DOM APIs',
          'TypeScript fundamentals: Interfaces, Generics, and Strict Type Safety',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'React.js Component Architecture & State Management',
        hours: '36 Hours',
        topics: [
          'React Hooks (useState, useEffect, useMemo, useCallback, custom hooks)',
          'Client-side routing, protected layouts, and API data fetching patterns',
          'Global state management with Redux Toolkit / Zustand and form validation',
        ],
      },
      {
        moduleNumber: 'Module 03',
        title: 'Node.js, Express.js, MongoDB & RESTful API Engineering',
        hours: '46 Hours',
        topics: [
          'Node.js event loop, Express routing, custom middleware, JWT & OAuth 2.0',
          'MongoDB schema modeling, indexing, Mongoose ODM, and aggregation pipelines',
        ],
      },
      {
        moduleNumber: 'Module 04',
        title: 'Supervised Post-Training Industry Internship (6 Weeks)',
        hours: '60 Hours Lab',
        topics: [
          'Agile scrum sprint planning, Jira task boards, and daily mentor standups',
          'End-to-end production capstone build with senior engineer code review',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:30 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '11:30 AM – 1:30 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'data-science-ai-ml',
    slug: 'data-science-ai-training-internship',
    title: 'Data Science Course with Internship in Itahari & Dharan',
    shortTitle: 'Data Science Course',
    category: 'Data Science & AI',
    trainingDuration: '3 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '150+ Hours',
    liveProjectsCount: 6,
    rating: '5.0',
    reviewsCount: 4295,
    learnersTrained: '1,240+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Master Python for Data Science, Statistical Modeling, Machine Learning, SQL, and Power BI with post-training internship.',
    overview:
      'Modeled after FITA’s flagship Data Science Master Program, this track covers exploratory data analysis with Pandas & NumPy, SQL analytical queries, interactive dashboards with Power BI, and predictive machine learning with Scikit-Learn, followed by a supervised internship after training completes.',
    internshipProjectTitle: 'Predictive Financial Credit Risk Engine & Executive BI Analytics Portal',
    internshipDeliverables: [
      'End-to-end data cleaning, feature engineering, and exploratory analysis pipeline',
      'Trained & evaluated Scikit-Learn / XGBoost model with FastAPI inference endpoint',
      'Verified Data Science Training + Internship Certificate',
    ],
    toolsCovered: ['Python', 'Pandas & NumPy', 'Scikit-Learn', 'SQL', 'Power BI', 'Tableau', 'Jupyter'],
    careerRoles: ['Data Scientist', 'Machine Learning Engineer', 'Data Analyst'],
    accentColor: '#0077FF',
    iconKey: 'brain',
    bannerImage: '/assets/fita/data-science.webp',
    logoImage: '/assets/fita/data-science.png',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Python for Data Analysis & Applied Statistics',
        hours: '35 Hours',
        topics: [
          'NumPy vectorized computing and Pandas DataFrame manipulation',
          'Probability distributions, hypothesis testing, A/B testing & correlation',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'SQL, Data Visualization & Power BI Dashboards',
        hours: '35 Hours',
        topics: [
          'Visual storytelling with Matplotlib, Seaborn, Plotly, and Power BI DAX',
          'Advanced SQL window functions, CTEs, and analytical aggregations',
        ],
      },
      {
        moduleNumber: 'Module 03',
        title: 'Machine Learning & Post-Training Internship Track',
        hours: '80 Hours',
        topics: [
          'Linear & Logistic Regression, Decision Trees, Random Forests, and XGBoost',
          '6-week supervised post-training internship on real business datasets',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '10:00 AM – 12:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
    ],
  },
  {
    id: 'data-analytics',
    slug: 'data-analytics-course',
    title: 'Data Analytics Course with Internship in Itahari & Dharan',
    shortTitle: 'Data Analytics Course',
    category: 'Data Science & AI',
    trainingDuration: '2.5 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '130+ Hours',
    liveProjectsCount: 5,
    rating: '5.0',
    reviewsCount: 3910,
    learnersTrained: '1,120+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Master Advanced Excel, SQL, Power BI, Tableau, and Python Data Analysis with guaranteed post-training internship.',
    overview:
      'Turn raw business data into actionable executive insights using Excel Pivot/Macros, PostgreSQL/MySQL, Microsoft Power BI, Tableau, and Python Pandas. Includes a supervised 6-week data analytics internship after training completion.',
    internshipProjectTitle: 'End-to-End Retail & Banking KPI Analytics Warehouse & Power BI Suite',
    internshipDeliverables: [
      'SQL data warehouse schema and automated ETL cleaning scripts',
      'Interactive multi-page Power BI & Tableau executive dashboards',
      'Dual Training + Post-Training Internship Certificate',
    ],
    toolsCovered: ['Power BI', 'SQL', 'Advanced Excel', 'Python Pandas', 'Tableau', 'Looker Studio'],
    careerRoles: ['Data Analyst', 'Business Intelligence (BI) Analyst', 'MIS Reporting Specialist'],
    accentColor: '#0284C7',
    iconKey: 'trending',
    bannerImage: '/assets/fita/data-analytics.webp',
    logoImage: '/assets/fita/Data-Analytics-1.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Advanced Excel MIS & SQL Database Querying',
        hours: '40 Hours',
        topics: [
          'XLOOKUP, INDEX-MATCH, Power Query, Pivot Dashboards, and VBA Macros',
          'SQL joins, group by, subqueries, CTEs, and window analytical functions',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Power BI, Tableau & Python Analytics + Internship',
        hours: '90 Hours',
        topics: [
          'Power BI data modeling, DAX measures, and Python Pandas EDA',
          'Supervised post-training data analytics internship on real company data',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:30 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '1:00 PM – 3:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
    ],
  },
  {
    id: 'digital-marketing-seo',
    slug: 'digital-marketing-training-internship',
    title: 'Digital Marketing Course with Internship in Itahari & Dharan',
    shortTitle: 'Digital Marketing Course',
    category: 'Digital Marketing',
    trainingDuration: '2 Months Practical Training',
    internshipDuration: '1 Month Post-Training Internship',
    totalHours: '110+ Hours',
    liveProjectsCount: 5,
    rating: '5.0',
    reviewsCount: 4380,
    learnersTrained: '1,520+',
    level: 'Beginner to Professional',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Run live Meta Ads, Google Search/Display campaigns, Technical SEO audits, and content funnels with a guaranteed agency internship.',
    overview:
      'Built for aspiring digital marketers, entrepreneurs, and growth specialists in Nepal. You will manage real ad budgets, optimize live websites for #1 Google rankings, set up Google Analytics 4 (GA4) conversion tracking, and complete a 1-month supervised digital marketing internship after training.',
    internshipProjectTitle: '360° Lead Generation, Local SEO & Paid Campaign Execution for Live Brands',
    internshipDeliverables: [
      'Complete on-page, off-page & technical SEO audit using Google Search Console & Ahrefs/SEMrush',
      'Live Meta (Facebook/Instagram) & Google Ads campaign setup with pixel tracking',
      'Verified Digital Marketing Training + Internship Certificate',
    ],
    toolsCovered: ['Google Ads', 'Meta Ads Manager', 'Google Analytics 4', 'Google Search Console', 'SEMrush / Ahrefs', 'WordPress', 'Canva Pro'],
    careerRoles: ['Digital Marketing Specialist', 'SEO Analyst', 'Performance Marketer', 'Social Media Strategist'],
    accentColor: '#0077FF',
    iconKey: 'trending',
    bannerImage: '/assets/fita/digital-marketing.webp',
    logoImage: '/assets/fita/Digital-Marketing.png',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Digital Marketing Foundations & WordPress Landing Pages',
        hours: '24 Hours',
        topics: [
          'Full-funnel digital marketing strategy, buyer personas, and competitor research',
          'Building high-converting landing pages with WordPress without coding',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Search Engine Optimization (On-Page, Off-Page & Technical SEO)',
        hours: '30 Hours',
        topics: [
          'Keyword intent research, topical authority mapping, and content optimization',
          'Technical SEO: XML sitemaps, robots.txt, Core Web Vitals, and Google Business Profile',
        ],
      },
      {
        moduleNumber: 'Module 03',
        title: 'Meta Ads, Google Ads (PPC) & Post-Training Agency Internship',
        hours: '56 Hours',
        topics: [
          'Meta Business Suite, Custom Audiences, Pixel tracking, and Google Search/YouTube Ads',
          '1-month supervised agency internship managing real campaigns after training',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '11:30 AM – 1:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '3:00 PM – 5:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
    ],
  },
  {
    id: 'python-full-stack-django',
    slug: 'python-django-training-internship',
    title: 'Python Training & Full Stack Internship in Itahari & Dharan',
    shortTitle: 'Python Training Course',
    category: 'Software & Web Development',
    trainingDuration: '2.5 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '130+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 4768,
    learnersTrained: '1,380+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Build scalable enterprise web applications and REST APIs with Python, Django, Django REST Framework, and PostgreSQL.',
    overview:
      'From core Python programming and object-oriented software engineering to Django MVT architecture, Django REST Framework (DRF), and PostgreSQL relational databases, followed by a supervised internship after training completes.',
    internshipProjectTitle: 'Hospital & Clinic Appointment ERP System with Automated Billing & Analytics',
    internshipDeliverables: [
      'PostgreSQL normalized database schema & Django ORM query optimization',
      'Secure REST APIs with Django REST Framework and Swagger documentation',
      'Verified Training + Post-Training Internship Completion Certificate',
    ],
    toolsCovered: ['Python 3.12', 'Django 5', 'Django REST Framework', 'PostgreSQL', 'HTML5/Tailwind', 'JavaScript', 'Git'],
    careerRoles: ['Python Developer', 'Django Backend Engineer', 'Full Stack Python Engineer'],
    accentColor: '#0284C7',
    iconKey: 'terminal',
    bannerImage: '/assets/fita/python.webp',
    logoImage: '/assets/fita/Python.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Core & Advanced Python Programming',
        hours: '35 Hours',
        topics: [
          'Python syntax, data structures (lists, dicts, sets, tuples), and functions',
          'Object-Oriented Programming (Classes, Inheritance, Polymorphism, Decorators)',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Django Web Framework, DRF APIs & PostgreSQL',
        hours: '45 Hours',
        topics: [
          'Django project structure, ORM models, migrations, and custom Admin panel',
          'Django REST Framework serializers, JWT auth, and PostgreSQL integration',
        ],
      },
      {
        moduleNumber: 'Module 03',
        title: 'Supervised Post-Training Python Internship',
        hours: '50 Hours Lab',
        topics: [
          'Sprint delivery of live enterprise module under senior mentor guidance',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:30 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Monday',
        days: 'Sun – Fri',
        timeSlot: '2:00 PM – 4:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 6,
      },
    ],
  },
  {
    id: 'ethical-hacking-cybersecurity',
    slug: 'cybersecurity-ethical-hacking-training-internship',
    title: 'Cyber Security & Ethical Hacking Course with Internship',
    shortTitle: 'Cyber Security Course',
    category: 'Cloud & Cybersecurity',
    trainingDuration: '2.5 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '125+ Hours',
    liveProjectsCount: 5,
    rating: '5.0',
    reviewsCount: 3230,
    learnersTrained: '810+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Master Kali Linux, VAPT, OWASP Top 10 web penetration testing, CCNA network defense, and SOC security auditing.',
    overview:
      'Practice hands-on defensive and offensive cybersecurity inside isolated virtual labs. Learn network reconnaissance, vulnerability assessment and penetration testing (VAPT), OWASP Top 10 web application security, and incident response reporting, followed by a supervised security internship after training completes.',
    internshipProjectTitle: 'Enterprise Web Application Vulnerability Assessment & Penetration Testing (VAPT) Audit',
    internshipDeliverables: [
      'Comprehensive OWASP Top 10 vulnerability assessment report with CVSS scoring',
      'Network packet analysis, firewall hardening, and SIEM log monitoring lab',
      'Verified Cybersecurity Training + Post-Training Internship Certificate',
    ],
    toolsCovered: ['Kali Linux', 'Burp Suite', 'Nmap', 'Wireshark', 'Metasploit', 'OWASP ZAP', 'Splunk / Wazuh'],
    careerRoles: ['Cybersecurity Analyst', 'Penetration Tester (VAPT)', 'SOC Analyst', 'Network Security Engineer'],
    accentColor: '#0077FF',
    iconKey: 'shield',
    bannerImage: '/assets/fita/cyber-security.webp',
    logoImage: '/assets/fita/Cyber-Security.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Networking Fundamentals (CCNA Core) & Kali Linux Admin',
        hours: '30 Hours',
        topics: [
          'OSI & TCP/IP models, subnetting, DNS, HTTP/HTTPS, and firewall rules',
          'Kali Linux command line, permissions, bash scripting, and virtual lab setup',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'VAPT, OWASP Top 10 Web Pentesting & Post-Training Internship',
        hours: '95 Hours',
        topics: [
          'Burp Suite, SQL Injection, XSS, CSRF, Nmap scanning, and Metasploit',
          '6-week supervised VAPT & SOC audit internship after training completion',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '3:00 PM – 5:00 PM',
        mode: 'Classroom + Cyber Lab',
        seatsLeft: 4,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Wednesday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:30 AM',
        mode: 'Classroom + Cyber Lab',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'aws-cloud-devops',
    slug: 'aws-devops-training-internship',
    title: 'AWS & DevOps Training Course with Internship in Itahari & Dharan',
    shortTitle: 'AWS & DevOps Course',
    category: 'Cloud & Cybersecurity',
    trainingDuration: '2.5 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '130+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 3498,
    learnersTrained: '720+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Automate cloud infrastructure and CI/CD pipelines with AWS, Azure, Linux, Docker, Kubernetes, Terraform, and GitHub Actions.',
    overview:
      'Modeled on FITA’s AWS & DevOps Master Program, this course equips you with hands-on Linux system administration, AWS core cloud architecture (EC2, S3, VPC, RDS, IAM), container orchestration with Docker & Kubernetes, and Terraform, followed by a supervised cloud internship after training completion.',
    internshipProjectTitle: 'Automated Multi-Stage Microservices CI/CD Pipeline on AWS with Docker & Terraform',
    internshipDeliverables: [
      'High-availability AWS VPC architecture provisioned with Terraform',
      'Containerized multi-tier web application running on Docker & Kubernetes',
      'Verified Cloud & DevOps Training + Internship Certificate',
    ],
    toolsCovered: ['AWS Cloud', 'Linux', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Jenkins', 'NGINX'],
    careerRoles: ['DevOps Engineer', 'AWS Cloud Engineer', 'Site Reliability Engineer (SRE)'],
    accentColor: '#0284C7',
    iconKey: 'cloud',
    bannerImage: '/assets/fita/aws.webp',
    logoImage: '/assets/fita/aws.png',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Linux Administration & AWS Cloud Solutions Architecture',
        hours: '55 Hours',
        topics: [
          'Linux CLI, Bash scripting, IAM, Custom VPC, EC2, S3, RDS, and Load Balancers',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Docker, Kubernetes, Terraform & Post-Training Cloud Internship',
        hours: '75 Hours',
        topics: [
          'Docker containers, Kubernetes deployments, Jenkins/GitHub Actions CI/CD',
          'Supervised 6-week cloud infrastructure internship after training complete',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Monday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:00 AM',
        mode: 'Classroom + Cloud Lab',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'ui-ux-graphic-design',
    slug: 'ui-ux-design-figma-training-internship',
    title: 'UI/UX Design Course with Internship in Itahari & Dharan',
    shortTitle: 'UI/UX Design Course',
    category: 'UI/UX & Creative Design',
    trainingDuration: '2 Months Practical Training',
    internshipDuration: '1 Month Post-Training Internship',
    totalHours: '105+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 3264,
    learnersTrained: '930+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Design user-centered web and mobile interfaces, scalable design systems, and interactive Figma prototypes with studio internship.',
    overview:
      'Learn the complete product design lifecycle used by top software studios: user research, wireframing, Figma auto-layout & component tokens, usability testing, and developer handoff, followed by a supervised studio internship after training completion.',
    internshipProjectTitle: 'Complete FinTech Mobile Banking App & SaaS Web Dashboard Design System',
    internshipDeliverables: [
      'UX research case study with user flows, empathy maps, and low-fi wireframes',
      'Multi-theme Figma Design System with reusable variables, tokens, and components',
      'Verified UI/UX Design Training + Internship Certificate',
    ],
    toolsCovered: ['Figma', 'FigJam', 'Adobe Photoshop', 'Adobe Illustrator', 'Maze Usability', 'Notion'],
    careerRoles: ['UI/UX Designer', 'Product Designer', 'Interaction Designer'],
    accentColor: '#0284C7',
    iconKey: 'palette',
    bannerImage: '/assets/fita/ui-ux-designer.webp',
    logoImage: '/assets/fita/UI-UX.png',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'UX Research, Wireframing & Figma Design Systems',
        hours: '55 Hours',
        topics: [
          'User interviews, journey maps, Auto-Layout 5.0, design tokens & component libraries',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Interactive Prototyping & Post-Training Studio Internship',
        hours: '50 Hours',
        topics: [
          'Smart Animate, usability testing, Dev Mode handoff, and 1-month studio internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '1:00 PM – 2:30 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 6,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Tuesday',
        days: 'Sun – Fri',
        timeSlot: '3:30 PM – 5:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'java-spring-boot-full-stack',
    slug: 'java-full-stack-training-internship',
    title: 'Java Training & Full Stack Internship in Itahari & Dharan',
    shortTitle: 'Java Full Stack Course',
    category: 'Software & Web Development',
    trainingDuration: '3 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '140+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 4510,
    learnersTrained: '1,160+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Enterprise-grade software engineering with Core Java, Spring Boot Microservices, Hibernate JPA, MySQL, and React.',
    overview:
      'Following FITA Academy’s industry-renowned Java Full Stack curriculum, this program trains you in Core & Advanced Java, JDBC, Hibernate ORM, Spring Boot REST microservices, Spring Security with JWT, MySQL, and React integration, followed by a supervised internship after training completes.',
    internshipProjectTitle: 'Core Banking & Microfinance Loan Management Enterprise Portal',
    internshipDeliverables: [
      'Spring Boot layered microservice backend with Spring Data JPA & Hibernate',
      'React frontend dashboard consuming secure Java REST endpoints',
      'Verified Java Full Stack Training + Internship Certificate',
    ],
    toolsCovered: ['Java 21', 'Spring Boot 3', 'Spring Security', 'Hibernate / JPA', 'MySQL', 'React.js', 'Maven'],
    careerRoles: ['Java Developer', 'Spring Boot Backend Engineer', 'Enterprise Full Stack Engineer'],
    accentColor: '#0284C7',
    iconKey: 'layers',
    bannerImage: '/assets/fita/java.webp',
    logoImage: '/assets/fita/java.png',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Core Java, OOP, Collections & JDBC',
        hours: '45 Hours',
        topics: [
          'Java syntax, OOP pillars, Collections Framework, Streams API, and Multithreading',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Spring Boot Microservices, React & Post-Training Internship',
        hours: '95 Hours',
        topics: [
          'Spring Boot REST APIs, Hibernate JPA, Spring Security, and 6-week enterprise internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:30 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
    ],
  },
  {
    id: 'qa-software-testing',
    slug: 'software-testing-qa-training-internship',
    title: 'Software Testing & Playwright/Selenium Course with Internship',
    shortTitle: 'Software Testing Course',
    category: 'Software & Web Development',
    trainingDuration: '2 Months Practical Training',
    internshipDuration: '1 Month Post-Training Internship',
    totalHours: '100+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 3185,
    learnersTrained: '790+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Master Manual QA, Agile Jira workflows, API testing with Postman, SQL validation, and Playwright/Selenium automation.',
    overview:
      'Modeled on FITA’s Software Testing Master Course, learn how to ensure zero-defect software releases through structured test planning, Jira bug tracking, Postman REST API testing, and Selenium/Playwright browser automation, followed by a supervised QA internship after training.',
    internshipProjectTitle: 'End-to-End Automated Regression & API Test Suite for E-Commerce Web App',
    internshipDeliverables: [
      'Test strategy, 150+ functional test cases, and Jira defect tracking reports',
      'Automated UI test framework using Selenium / Playwright & Page Object Model',
      'Verified QA Engineering Training + Internship Certificate',
    ],
    toolsCovered: ['Selenium', 'Playwright', 'Postman', 'Jira', 'SQL', 'JMeter', 'Git'],
    careerRoles: ['QA Engineer', 'Automation Test Engineer', 'Software Test Analyst'],
    accentColor: '#0284C7',
    iconKey: 'check',
    bannerImage: '/assets/fita/software-testing.webp',
    logoImage: '/assets/fita/Software-Testing.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Manual Testing, Agile Jira & Postman API Testing',
        hours: '45 Hours',
        topics: [
          'SDLC/STLC, test case design, defect lifecycle, SQL validation, and Postman collections',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Selenium & Playwright Automation + Post-Training QA Internship',
        hours: '55 Hours',
        topics: [
          'Page Object Model (POM) automation suites and 1-month live QA internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Monday',
        days: 'Sun – Fri',
        timeSlot: '3:30 PM – 5:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'selenium-automation',
    slug: 'selenium-automation-training',
    title: 'Selenium & Playwright Automation Testing Course with Internship',
    shortTitle: 'Selenium & Playwright Course',
    category: 'Software & Web Development',
    trainingDuration: '2 Months Practical Training',
    internshipDuration: '1 Month Post-Training Internship',
    totalHours: '95+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 2940,
    learnersTrained: '680+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Automate modern web applications using Java/Python, Selenium WebDriver, Playwright, TestNG, and CI/CD pipelines.',
    overview:
      'Build scalable test automation frameworks from scratch using Selenium WebDriver and Microsoft Playwright, complete with continuous testing integration and a 1-month post-training QA automation internship.',
    internshipProjectTitle: 'Cross-Browser Automated CI/CD Test Framework for Banking Portal',
    internshipDeliverables: [
      'Data-driven Page Object Model (POM) test framework with HTML reporting',
      'Verified Automation Testing Training + Internship Certificate',
    ],
    toolsCovered: ['Selenium WebDriver', 'Playwright', 'Java / TypeScript', 'TestNG', 'Maven', 'Jenkins'],
    careerRoles: ['SDET', 'Automation QA Engineer', 'Playwright Test Engineer'],
    accentColor: '#0077FF',
    iconKey: 'check',
    bannerImage: '/assets/fita/selenium.webp',
    logoImage: '/assets/fita/Selenium.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Core Java/TypeScript for Test Automation & WebDriver',
        hours: '45 Hours',
        topics: [
          'Locators, XPath, waits, handling frames/windows, and TestNG assertions',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Playwright Framework & Post-Training Automation Internship',
        hours: '50 Hours',
        topics: [
          'End-to-end Playwright automation and 1-month supervised QA internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '3:00 PM – 4:30 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'power-bi-analytics',
    slug: 'power-bi-training-internship',
    title: 'Power BI & Business Intelligence Course with Internship',
    shortTitle: 'Power BI Course',
    category: 'Data Science & AI',
    trainingDuration: '1.5 Months Practical Training',
    internshipDuration: '1 Month Post-Training Internship',
    totalHours: '80+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 3120,
    learnersTrained: '890+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Master Power Query ETL, Data Modeling, Advanced DAX, and Executive BI Dashboards with post-training internship.',
    overview:
      'Learn how to connect disparate data sources, build star-schema data models, write complex DAX calculations, and publish interactive executive dashboards in Microsoft Power BI, followed by a supervised BI internship.',
    internshipProjectTitle: 'Multi-Branch Sales, Supply Chain & Financial P&L Power BI Suite',
    internshipDeliverables: [
      'Star-schema data model with 30+ custom DAX time-intelligence measures',
      'Verified Power BI Training + Post-Training Internship Certificate',
    ],
    toolsCovered: ['Microsoft Power BI', 'DAX', 'Power Query', 'SQL Server', 'Advanced Excel'],
    careerRoles: ['Power BI Developer', 'BI Reporting Analyst', 'Data Visualization Specialist'],
    accentColor: '#0077FF',
    iconKey: 'trending',
    bannerImage: '/assets/fita/power-bi-course.webp',
    logoImage: '/assets/fita/Power-BI.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Power Query ETL, Star Schema Modeling & DAX Mastery',
        hours: '45 Hours',
        topics: [
          'Data transformation, relationships, calculated columns, and time-intelligence DAX',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Executive Dashboard Design & Post-Training BI Internship',
        hours: '35 Hours',
        topics: [
          'Row-level security, Power BI Service publishing, and 1-month BI internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:00 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'data-engineering',
    slug: 'data-engineering-course',
    title: 'Data Engineering Course with Internship in Itahari & Dharan',
    shortTitle: 'Data Engineering Course',
    category: 'Data Science & AI',
    trainingDuration: '3 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '140+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 2890,
    learnersTrained: '540+',
    level: 'Intermediate to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Build scalable big-data ETL pipelines, data lakes, and cloud warehouses with Python, SQL, Apache Spark, Airflow, and AWS.',
    overview:
      'Learn modern data engineering architecture including Python & Advanced SQL, Apache Spark distributed processing, Apache Airflow workflow orchestration, Snowflake/Redshift warehousing, and a 6-week post-training data engineering internship.',
    internshipProjectTitle: 'Automated Real-Time Streaming & Batch ETL Data Lakehouse Pipeline',
    internshipDeliverables: [
      'Orchestrated Airflow & PySpark ETL pipeline processing millions of records',
      'Verified Data Engineering Training + Internship Certificate',
    ],
    toolsCovered: ['Python', 'Advanced SQL', 'Apache Spark (PySpark)', 'Apache Airflow', 'AWS S3 / Redshift', 'Kafka', 'Docker'],
    careerRoles: ['Data Engineer', 'ETL Pipeline Developer', 'Big Data Engineer'],
    accentColor: '#0284C7',
    iconKey: 'layers',
    bannerImage: '/assets/fita/Data-engineering-1.webp',
    logoImage: '/assets/fita/Data-Engineering.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Python, Advanced SQL & Data Warehousing Architecture',
        hours: '50 Hours',
        topics: [
          'Dimensional modeling, OLTP vs OLAP, Python ETL scripting, and query optimization',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'PySpark, Airflow, Cloud Data Lakes & Post-Training Internship',
        hours: '90 Hours',
        topics: [
          'Distributed data processing with Spark, Airflow DAGs, and 6-week live internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '3:30 PM – 5:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'flutter-mobile-app',
    slug: 'flutter-app-development-training-internship',
    title: 'Flutter Mobile App Development Course with Internship',
    shortTitle: 'Flutter Mobile App Dev',
    category: 'Mobile App Development',
    trainingDuration: '2.5 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '125+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 2745,
    learnersTrained: '790+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan · Live Online',
    tagline: 'Build native-grade Android and iOS mobile apps using Dart, Flutter, Riverpod/BLoC, REST APIs, and Firebase.',
    overview:
      'Master Google’s Flutter framework and Dart programming language to build smooth, high-performance mobile apps for Android and iOS from a single codebase, followed by a 6-week supervised app studio internship after training completes.',
    internshipProjectTitle: 'On-Demand Delivery & Ride Booking Mobile Application with Real-Time Tracking',
    internshipDeliverables: [
      'Complete Dart & Flutter mobile app with clean architecture and responsive UI',
      'Signed APK / App Bundle release package and Post-Training Internship Certificate',
    ],
    toolsCovered: ['Dart', 'Flutter', 'Android Studio', 'Firebase', 'REST APIs', 'Bloc / Riverpod', 'Git'],
    careerRoles: ['Flutter Mobile Developer', 'Cross-Platform App Engineer', 'Android / iOS App Developer'],
    accentColor: '#0077FF',
    iconKey: 'smartphone',
    bannerImage: '/assets/fita/full-stack-developer.webp',
    logoImage: '/assets/fita/flutter.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Dart OOP & Flutter Responsive UI Architecture',
        hours: '55 Hours',
        topics: [
          'Dart async programming, Material 3 widgets, animations, and GoRouter navigation',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'State Management, REST APIs & Post-Training App Internship',
        hours: '70 Hours',
        topics: [
          'Riverpod/BLoC, Firebase Auth/Firestore, and 6-week mobile app internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '2:00 PM – 4:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '1:00 PM – 3:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 6,
      },
    ],
  },
  {
    id: 'graphic-design-video-editing',
    slug: 'graphic-design-video-editing-training-internship',
    title: 'Graphic Design & Video Editing Course with Internship',
    shortTitle: 'Graphic Design & Video Editing',
    category: 'UI/UX & Creative Design',
    trainingDuration: '2 Months Practical Training',
    internshipDuration: '1 Month Post-Training Internship',
    totalHours: '100+ Hours',
    liveProjectsCount: 6,
    rating: '5.0',
    reviewsCount: 3340,
    learnersTrained: '1,310+',
    level: 'Beginner to Professional',
    deliveryModes: 'Itahari · Dharan',
    tagline: 'Master Adobe Photoshop, Illustrator, InDesign, Premiere Pro, and After Effects with a 1-month creative agency internship.',
    overview:
      'A practical studio course covering brand identity design, social media campaign creatives, print layout, commercial video editing, color grading, and motion graphics, followed by a supervised 1-month internship after training completion.',
    internshipProjectTitle: 'Complete Brand Identity Package & Commercial Promo Reel for Regional Businesses',
    internshipDeliverables: [
      'Brand guidelines book (logo vector suite, typography, packaging & stationery)',
      'Edited 60-second promotional commercial & Post-Training Internship Certificate',
    ],
    toolsCovered: ['Adobe Photoshop', 'Adobe Illustrator', 'Adobe InDesign', 'Adobe Premiere Pro', 'After Effects', 'Canva Pro'],
    careerRoles: ['Graphic Designer', 'Video Editor', 'Brand Identity Designer'],
    accentColor: '#0077FF',
    iconKey: 'palette',
    bannerImage: '/assets/fita/ui-ux-designer.webp',
    logoImage: '/assets/fita/UI-UX.png',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Commercial Graphic Design (Photoshop, Illustrator & InDesign)',
        hours: '55 Hours',
        topics: [
          'Brand identity, social media ad creatives, vector logos, and CMYK print design',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Premiere Pro, After Effects & Post-Training Studio Internship',
        hours: '45 Hours',
        topics: [
          'Commercial video editing, motion graphics, and 1-month agency internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:30 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '11:00 AM – 1:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 3,
      },
    ],
  },
  {
    id: 'php-laravel-full-stack',
    slug: 'php-laravel-training-internship',
    title: 'PHP & Laravel Full Stack Development Course with Internship',
    shortTitle: 'PHP & Laravel Course',
    category: 'Software & Web Development',
    trainingDuration: '2.5 Months Practical Training',
    internshipDuration: '1.5 Months Post-Training Internship',
    totalHours: '120+ Hours',
    liveProjectsCount: 4,
    rating: '5.0',
    reviewsCount: 2875,
    learnersTrained: '890+',
    level: 'Beginner to Advanced',
    deliveryModes: 'Itahari · Dharan',
    tagline: 'Build dynamic CMS platforms, ERP portals, and e-commerce applications using PHP 8, Laravel 11, MySQL, and Tailwind CSS.',
    overview:
      'Learn modern PHP 8 OOP, Laravel 11 MVC architecture, Eloquent ORM, Blade templating, REST APIs, and local payment gateway integration, followed by a supervised 6-week internship after training completion.',
    internshipProjectTitle: 'Dynamic School / College Management & Online Fee Portal in Laravel 11',
    internshipDeliverables: [
      'Multi-role Laravel 11 web portal with Eloquent ORM and MySQL migrations',
      'Verified PHP & Laravel Training + Post-Training Internship Certificate',
    ],
    toolsCovered: ['PHP 8.3', 'Laravel 11', 'MySQL', 'Tailwind CSS', 'JavaScript', 'Composer', 'Git'],
    careerRoles: ['Laravel Developer', 'PHP Full Stack Developer', 'Backend Web Developer'],
    accentColor: '#0077FF',
    iconKey: 'code',
    bannerImage: '/assets/fita/full-stack-developer.webp',
    logoImage: '/assets/fita/Full-Stack.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Modern PHP 8 OOP, MySQL & Laravel 11 MVC Architecture',
        hours: '70 Hours',
        topics: [
          'Routing, middleware, controllers, Blade components, Eloquent ORM & Sanctum APIs',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Supervised 6-Week Post-Training Laravel Internship',
        hours: '50 Hours Lab',
        topics: [
          'Team development of a production Laravel ERP/CMS with mentor code review',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Dharan Branch',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:30 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
      {
        branch: 'Itahari Head Office',
        startDate: 'Next Sunday',
        days: 'Sun – Fri',
        timeSlot: '12:00 PM – 2:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
    ],
  },
  {
    id: 'accounting-tally-office-it',
    slug: 'accounting-tally-advanced-excel-internship',
    title: 'Tally Prime, GST/VAT, Advanced Excel & Office IT Course with Internship',
    shortTitle: 'Tally & Advanced Excel Course',
    category: 'Accounting & Foundation IT',
    trainingDuration: '2 Months Practical Training',
    internshipDuration: '1 Month Post-Training Internship',
    totalHours: '95+ Hours',
    liveProjectsCount: 3,
    rating: '5.0',
    reviewsCount: 4460,
    learnersTrained: '1,850+',
    level: 'Beginner to Professional',
    deliveryModes: 'Itahari · Dharan',
    tagline: 'Master MS Office Suite, Advanced Excel MIS Dashboards, Tally Prime ERP, VAT/GST/TDS accounting, and professional communication.',
    overview:
      'Designed for commerce students, banking aspirants, and office professionals in Itahari and Dharan. Gain complete fluency in Advanced Excel formulas & pivot dashboards, computerized accounting with Tally Prime, and a 1-month practical accounting internship after training.',
    internshipProjectTitle: 'Full Fiscal Year Company Books, Inventory, Payroll & Tax Return Simulation',
    internshipDeliverables: [
      'Automated Excel MIS financial dashboard with XLOOKUP & Pivot Tables',
      'Complete Tally Prime company ledger and Post-Training Internship Certificate',
    ],
    toolsCovered: ['Tally Prime ERP', 'Advanced MS Excel', 'GST / Nepal VAT & TDS', 'MS Word & PowerPoint'],
    careerRoles: ['Accountant / Finance Executive', 'MIS Data Executive', 'Office Administrator'],
    accentColor: '#0284C7',
    iconKey: 'calculator',
    bannerImage: '/assets/fita/data-analytics.webp',
    logoImage: '/assets/fita/Tally.webp',
    modules: [
      {
        moduleNumber: 'Module 01',
        title: 'Advanced Excel for Financial & MIS Data Analysis',
        hours: '45 Hours',
        topics: [
          'Logical functions, XLOOKUP, INDEX-MATCH, Pivot Tables, and automated MIS sheets',
        ],
      },
      {
        moduleNumber: 'Module 02',
        title: 'Tally Prime ERP, Inventory, Payroll, Tax & Post-Training Internship',
        hours: '50 Hours',
        topics: [
          'Voucher entry, bank reconciliation, VAT/GST/TDS entries, and 1-month practical internship',
        ],
      },
    ],
    upcomingBatches: [
      {
        branch: 'Itahari Head Office',
        startDate: 'Every Sunday',
        days: 'Sun – Fri',
        timeSlot: '9:30 AM – 11:00 AM',
        mode: 'Classroom + Internship',
        seatsLeft: 5,
      },
      {
        branch: 'Dharan Branch',
        startDate: 'Every Sunday',
        days: 'Sun – Fri',
        timeSlot: '3:30 PM – 5:00 PM',
        mode: 'Classroom + Internship',
        seatsLeft: 4,
      },
    ],
  },
];

export const TRAINING_METHODOLOGY = [
  {
    step: '01. Practical Skill Foundation',
    title: 'Learn Directly From Working IT Professionals',
    description:
      'Zero dry theory slides. Every session is conducted inside our coding and design labs at Itahari Sky Plaza and Dharan Meru Complex, writing real code from Day 1.',
  },
  {
    step: '02. Real-Time Project Workshops',
    title: 'Build Commercial-Grade Capstone Modules',
    description:
      'Apply every module immediately to structured practical assignments—REST APIs, security audits, ad campaigns, and responsive UI systems.',
  },
  {
    step: '03. Post-Training Supervised Internship',
    title: 'Guaranteed Internship After Training Complete',
    description:
      'Immediately after completing your training syllabus, transition into our supervised internship bay to work in agile sprints under senior mentors on real-world projects.',
  },
  {
    step: '04. Dual Certification & Portfolio',
    title: 'Graduate With Training + Internship Certificates',
    description:
      'Receive your Blue Fox Academy Course Completion Certificate plus a separate Supervised Internship Experience Certificate backed by your live project portfolio.',
  },
];

export const STUDENT_TESTIMONIALS = [
  {
    name: 'Aayush Bhattarai',
    role: 'MERN Stack Training & Post-Training Internship Graduate',
    campus: 'Itahari Head Office (Sky Plaza)',
    outcome: 'Completed 3 months practical training followed by 1.5 months supervised full-stack internship.',
    quote:
      'I recently completed the Full Stack Developer course at Blue Fox Academy in Itahari, and it was a great learning experience. The trainers were knowledgeable, and after training completed, the 6-week supervised internship helped me build and deploy real React and Node.js applications.',
    rating: '5.0',
  },
  {
    name: 'Samikshya Limbu',
    role: 'UI/UX Design & Post-Training Internship Alumni',
    campus: 'Dharan Branch (Meru Complex)',
    outcome: 'Completed 2 months UI/UX training + 1 month design studio internship at Dharan Branch.',
    quote:
      'I joined the UI/UX Design course at Blue Fox Academy Dharan Branch (Meru Complex). The practical Figma sessions were crystal clear, and the internship provided right after training completion allowed me to build a complete 40-screen FinTech design system.',
    rating: '5.0',
  },
  {
    name: 'Roshan Karki',
    role: 'Data Science, Power BI & AI Internship Track',
    campus: 'Itahari Head Office (Sky Plaza)',
    outcome: 'Completed Data Analytics & Machine Learning training + supervised BI internship.',
    quote:
      'I recently completed the Power BI and Data Science modules at Blue Fox Academy and found it to be an excellent learning experience. The hands-on training with real datasets followed by the post-training internship gave me real industry confidence.',
    rating: '5.0',
  },
  {
    name: 'Prashansa Shrestha',
    role: 'Digital Marketing & SEO Post-Training Intern',
    campus: 'Dharan Branch (Meru Complex)',
    outcome: 'Completed 2 months Digital Marketing training + 1 month live agency internship.',
    quote:
      'Instead of just explaining theory, Blue Fox Academy trained us on live Google Search Console, SEO audits, and Meta Ads Manager, and then gave us a full 1-month supervised internship after training completed.',
    rating: '5.0',
  },
];
