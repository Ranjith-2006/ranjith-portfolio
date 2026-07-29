// =============================================
// PERSONAL DATA - Update this file with your info
// =============================================

export const personalInfo = {
  name: "Ranjithkumar R",
  title: "Full Stack Developer",
  roles: [
    "Full Stack Developer",
    "React Developer",
    "UI/UX Designer",
    "Software Engineer",
    "IT Student",
  ],
  email: "ranjithkumar@example.com",
  phone: "+91 98765 43210",
  location: "Chennai, Tamil Nadu, India",
  github: "https://github.com/Ranjith-2006",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
  resume: "/resume.pdf",
  bio: "Hi, I'm Ranjithkumar R, a 3rd-year B.Tech Information Technology student at R.M.K Engineering College. I'm an aspiring Full Stack Developer with a strong passion for React development and UI/UX design. I enjoy creating modern, responsive, and user-friendly web applications while continuously learning new technologies to build innovative digital experiences.",
  objective:
    "To leverage my technical skills and creativity in developing innovative solutions that make a meaningful impact, while continuously growing as a software engineer in a dynamic and collaborative environment.",
};

// =============================================
// SKILLS DATA
// =============================================

export const skillsData = [
  {
    category: "Programming Languages",
    icon: "💻",
    skills: [
      { name: "C", level: 80, icon: "SiC" },
      { name: "C++", level: 82, icon: "SiCplusplus" },
      { name: "Java", level: 85, icon: "FaJava" },
      { name: "Python", level: 88, icon: "SiPython" },
      { name: "JavaScript", level: 92, icon: "SiJavascript" },
    ],
  },
  {
    category: "Frontend",
    icon: "🎨",
    skills: [
      { name: "HTML", level: 95, icon: "SiHtml5" },
      { name: "CSS", level: 90, icon: "SiCss" },
      { name: "React", level: 90, icon: "SiReact" },
      { name: "Tailwind CSS", level: 88, icon: "SiTailwindcss" },
      { name: "Bootstrap", level: 85, icon: "SiBootstrap" },
    ],
  },
  {
    category: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: 82, icon: "SiNodedotjs" },
      { name: "Express.js", level: 80, icon: "SiExpress" },
    ],
  },
  {
    category: "Database",
    icon: "🗄️",
    skills: [
      { name: "MongoDB", level: 80, icon: "SiMongodb" },
      { name: "MySQL", level: 78, icon: "SiMysql" },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: "🛠️",
    skills: [
      { name: "Git", level: 88, icon: "SiGit" },
      { name: "GitHub", level: 90, icon: "SiGithub" },
      { name: "VS Code", level: 95, icon: "TbBrandVscode" },
      { name: "Postman", level: 85, icon: "SiPostman" },
      { name: "Vite", level: 82, icon: "SiVite" },
    ],
  },
];

// =============================================
// PROJECTS DATA
// =============================================

export const projectsData = [
  {
    id: 1,
    title: "AI Chat Assistant",
    description:
      "A full-featured AI-powered chat application with real-time messaging, code highlighting, and conversation history. Built with React and integrated with OpenAI's GPT API.",
    image: null,
    technologies: ["React", "Node.js", "OpenAI API", "MongoDB", "Tailwind CSS"],
    category: ["AI", "Full Stack"],
    github: "https://github.com/yourusername/ai-chat",
    demo: "https://ai-chat-demo.vercel.app",
    features: [
      "Real-time AI responses",
      "Code syntax highlighting",
      "Conversation history",
      "Dark/Light mode",
    ],
    color: "#6366F1",
  },
  {
    id: 2,
    title: "E-Commerce Platform",
    description:
      "A scalable MERN stack e-commerce platform with user authentication, product management, cart, payment integration, and an admin dashboard.",
    image: null,
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "Stripe"],
    category: ["Full Stack", "React"],
    github: "https://github.com/yourusername/ecommerce",
    demo: "https://ecommerce-demo.vercel.app",
    features: [
      "JWT Authentication",
      "Stripe Payment",
      "Admin Dashboard",
      "Order Tracking",
    ],
    color: "#8B5CF6",
  },
  {
    id: 3,
    title: "Portfolio Website",
    description:
      "This very portfolio website built with React, Vite, and Tailwind CSS featuring stunning animations, 3D backgrounds, and a modern glassmorphism design.",
    image: null,
    technologies: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Three.js"],
    category: ["React", "Full Stack"],
    github: "https://github.com/Ranjith-2006/ranjith-portfolio",
    demo: "https://ranjith-portfolio-website.vercel.app",
    features: [
      "3D Hero Section",
      "Framer Motion Animations",
      "Email Integration",
      "Fully Responsive",
    ],
    color: "#06B6D4",
  },
  {
    id: 4,
    title: "DSA Visualizer",
    description:
      "An interactive data structures and algorithms visualizer built in Java with a Swing GUI. Visualizes sorting algorithms, graph traversal, and tree operations.",
    image: null,
    technologies: ["Java", "Swing", "Data Structures", "Algorithms"],
    category: ["Java"],
    github: "https://github.com/yourusername/dsa-visualizer",
    demo: null,
    features: [
      "15+ Algorithms",
      "Step-by-step animation",
      "Speed control",
      "Custom input",
    ],
    color: "#F59E0B",
  },
  {
    id: 5,
    title: "ML Sentiment Analyzer",
    description:
      "A Python-based sentiment analysis tool using NLP and machine learning to classify product reviews and social media posts with 94% accuracy.",
    image: null,
    technologies: ["Python", "scikit-learn", "NLTK", "Flask", "Pandas"],
    category: ["AI", "Python"],
    github: "https://github.com/yourusername/sentiment-analyzer",
    demo: "https://sentiment-api.herokuapp.com",
    features: [
      "94% Accuracy",
      "REST API",
      "Batch Processing",
      "Visualization Dashboard",
    ],
    color: "#10B981",
  },
  {
    id: 6,
    title: "Task Management App",
    description:
      "A collaborative task management application with drag-and-drop Kanban boards, real-time updates, team collaboration, and productivity analytics.",
    image: null,
    technologies: ["React", "Node.js", "Socket.io", "PostgreSQL", "Redux"],
    category: ["Full Stack", "React"],
    github: "https://github.com/yourusername/taskmanager",
    demo: "https://taskmanager-demo.vercel.app",
    features: [
      "Drag & Drop",
      "Real-time Updates",
      "Team Collaboration",
      "Analytics",
    ],
    color: "#EF4444",
  },
];

// =============================================
// EXPERIENCE DATA
// =============================================

export const experienceData = [
  {
    id: 1,
    type: "internship",
    title: "Software Development Intern",
    company: "Tech Startup XYZ",
    location: "Remote",
    duration: "June 2024 – August 2024",
    description:
      "Developed and maintained React-based web applications, collaborated with senior developers, and contributed to improving system performance by 30%.",
    points: [
      "Built 3 production-ready React components used by 10,000+ users",
      "Optimized database queries reducing API response time by 40%",
      "Participated in Agile sprints and code reviews",
      "Integrated third-party APIs including payment gateways",
    ],
    icon: "💼",
    color: "#6366F1",
  },
  {
    id: 2,
    type: "training",
    title: "Full Stack Development Training",
    company: "Udemy / Self-Paced",
    location: "Online",
    duration: "Jan 2024 – May 2024",
    description:
      "Completed comprehensive full stack development training covering MERN stack, REST APIs, and modern deployment practices.",
    points: [
      "Mastered React, Node.js, Express, and MongoDB",
      "Built 10+ full stack projects",
      "Learned DevOps fundamentals including Docker and CI/CD",
      "Completed 200+ hours of coding practice",
    ],
    icon: "📚",
    color: "#8B5CF6",
  },
  {
    id: 3,
    type: "hackathon",
    title: "Smart India Hackathon - Finalist",
    company: "Ministry of Education, GOI",
    location: "National Level",
    duration: "September 2023",
    description:
      "Reached the national finals of Smart India Hackathon 2023 with an AI-based solution for rural healthcare accessibility.",
    points: [
      "Developed AI-powered symptom checker in 36 hours",
      "Presented to panel of industry experts and government officials",
      "Recognized among top 10 teams nationally",
      "Solution adopted for pilot testing in 2 districts",
    ],
    icon: "🏆",
    color: "#F59E0B",
  },
  {
    id: 4,
    type: "workshop",
    title: "Cloud Computing Workshop",
    company: "AWS & College Tech Club",
    location: "On-Site",
    duration: "March 2023",
    description:
      "Participated in a 3-day intensive cloud computing workshop covering AWS services, serverless architecture, and cloud deployment.",
    points: [
      "Hands-on with EC2, S3, Lambda, and RDS",
      "Deployed a full stack app on AWS",
      "Received AWS Cloud Practitioner prep materials",
      "Networked with 50+ tech professionals",
    ],
    icon: "☁️",
    color: "#06B6D4",
  },
];

// =============================================
// CERTIFICATIONS DATA
// =============================================

export const certificationsData = [
  {
    id: 1,
    name: "Oracle Cloud Infrastructure 2025 Certified Foundations Associate",
    issuer: "Oracle University",
    date: "February 17, 2026",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/50/Oracle_logo.svg/200px-Oracle_logo.svg.png",
    link: "https://verify.onwingspan.com",
    color: "#F80000",
    badge: "🛡️",
  },
  {
    id: 2,
    name: "Java Foundation Certification",
    issuer: "Infosys Springboard",
    date: "February 12, 2026",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Infosys_logo.svg/200px-Infosys_logo.svg.png",
    link: "https://verify.onwingspan.com",
    color: "#0073B1",
    badge: "☕",
  },
  {
    id: 3,
    name: "TechA AWS Solution Architect Certification",
    issuer: "Infosys Springboard",
    date: "January 28, 2026",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Infosys_logo.svg/200px-Infosys_logo.svg.png",
    link: "https://verify.onwingspan.com",
    color: "#FF9900",
    badge: "☁️",
  },
  {
    id: 4,
    name: "Java Language Features",
    issuer: "Infosys Springboard",
    date: "September 23, 2025",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Infosys_logo.svg/200px-Infosys_logo.svg.png",
    link: "https://verify.onwingspan.com",
    color: "#0073B1",
    badge: "☕",
  },
  {
    id: 5,
    name: "Java Programming Fundamentals",
    issuer: "Infosys Springboard",
    date: "September 23, 2025",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/cd/Infosys_logo.svg/200px-Infosys_logo.svg.png",
    link: "https://verify.onwingspan.com",
    color: "#0073B1",
    badge: "☕",
  },
  {
    id: 6,
    name: "Meta Front-End Developer Certificate",
    issuer: "Meta / Coursera",
    date: "November 2023",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Meta_Platforms_Inc._logo.svg/200px-Meta_Platforms_Inc._logo.svg.png",
    link: "#",
    color: "#0866FF",
    badge: "🏅",
  },
  {
    id: 7,
    name: "AWS Cloud Practitioner",
    issuer: "Amazon Web Services",
    date: "September 2023",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/93/Amazon_Web_Services_Logo.svg/200px-Amazon_Web_Services_Logo.svg.png",
    link: "#",
    color: "#FF9900",
    badge: "☁️",
  },
  {
    id: 8,
    name: "Google Data Analytics Certificate",
    issuer: "Google / Coursera",
    date: "July 2023",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Google_2015_logo.svg/200px-Google_2015_logo.svg.png",
    link: "#",
    color: "#4285F4",
    badge: "📊",
  },
  {
    id: 9,
    name: "JavaScript Algorithms & Data Structures",
    issuer: "freeCodeCamp",
    date: "April 2023",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/FreeCodeCamp_logo.png/200px-FreeCodeCamp_logo.png",
    link: "#",
    color: "#0A0A23",
    badge: "⚡",
  },
  {
    id: 10,
    name: "React - The Complete Guide",
    issuer: "Udemy",
    date: "February 2023",
    logo: "https://www.udemy.com/staticx/udemy/images/v7/logo-udemy.svg",
    link: "#",
    color: "#A435F0",
    badge: "⚛️",
  },
  {
    id: 11,
    name: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    date: "January 2023",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/40/HackerRank_Icon-1000px.png/200px-HackerRank_Icon-1000px.png",
    link: "#",
    color: "#00EA64",
    badge: "🧩",
  },
];

// =============================================
// ACHIEVEMENTS / STATS DATA
// =============================================

export const achievementsData = [
  { id: 1, count: 25, label: "Projects Completed", icon: "🚀", suffix: "+" },
  { id: 2, count: 17, label: "Certifications", icon: "🏆", suffix: "+" },
  { id: 3, count: 500, label: "Problems Solved", icon: "🧠", suffix: "+" },
  { id: 4, count: 20, label: "Technologies Learned", icon: "⚡", suffix: "+" },
];

// =============================================
// EDUCATION DATA
// =============================================

export const educationData = [
  {
    id: 1,
    degree: "B.Tech in Information Technology",
    institution: "R.M.K Engineering College",
    duration: "2023 – 2027",
    grade: "CGPA: 8.5/10",
    description:
      "Specialized in Software Engineering, Web Development, Data Structures, Algorithms, and UI/UX Design.",
    icon: "🎓",
  },
  {
    id: 2,
    degree: "Higher Secondary Education (PCM + CS)",
    institution: "Your School Name",
    duration: "2019 – 2021",
    grade: "Percentage: 92%",
    description:
      "Excelled in Physics, Chemistry, Mathematics, and Computer Science. School topper in Computer Science subject.",
    icon: "🏫",
  },
];

// =============================================
// NAV LINKS
// =============================================

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "certifications", label: "Certifications" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
];
