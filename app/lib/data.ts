export const personalInfo = {
  name: "Aysar Eftaiha",
  title: "Full Stack Developer",
  subtitle: ".NET Core · MERN Stack · API Design",
  email: "aysar_eftaiha@hotmail.com",
  phone: "+962 789 093 505",
  location: "Amman, Jordan",
  github: "https://github.com/aissar-eftaiha",
  linkedin: "https://www.linkedin.com/in/aysar-eftaiha/",
  summary:
    "Full Stack Developer with hands-on production experience building scalable web applications using .NET Core and the MERN Stack.",
};

export const skills = [
  {
    category: "Backend",
    icon: "Server",
    items: [
      { name: "C# / .NET Core", level: 90 },
      { name: "ASP.NET", level: 88 },
      { name: "Node.js", level: 82 },
      { name: "Express.js", level: 80 },
      { name: "REST API Design", level: 92 },
    ],
  },
  {
    category: "Frontend",
    icon: "Monitor",
    items: [
      { name: "React", level: 82 },
      { name: "TypeScript", level: 78 },
      { name: "Redux Toolkit", level: 75 },
      { name: "Tailwind CSS", level: 80 },
      { name: "HTML / CSS", level: 88 },
    ],
  },
  {
    category: "Databases",
    icon: "Database",
    items: [
      { name: "PostgreSQL", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "Entity Framework", level: 78 },
    ],
  },
  {
    category: "Tools & DevOps",
    icon: "Wrench",
    items: [
      { name: "Git & GitHub", level: 88 },
      { name: "Vercel / Railway", level: 75 },
      { name: "Render / Atlas", level: 72 },
      { name: "Postman", level: 85 },
    ],
  },
];

export const experience = [
  {
    company: "Unlimited Innovation",
    role: "Software Engineer",
    period: "Feb 2026 – may 2026",
    location: "Amman, Jordan",
    current: false,
    description:
      "Developing and maintaining full-stack web applications using .NET Core. Contributing to API development, backend architecture design, and cross-functional team collaboration to deliver production-grade features.",
    tech: [".NET Core", "C#", "REST APIs", "MYSQL", "API Integration"],
  },
  {
    company: "Simplify9",
    role: "Software Developer",
    period: "Jul 2025 – Dec 2025",
    location: "Amman, Jordan",
    current: false,
    description:
      "During my time at Simplify9, I worked as a full stack developer contributing to Mealivery, a food delivery platform. On the back end, I built and maintained RESTful APIs using C# and ASP.NET Core, and worked with PostgreSQL for database management. On the front end, I developed and resolved tasks using React.js and TypeScript, helping deliver a smoother user experience. I also participated in debugging sessions and code reviews, which sharpened my attention to detail and collaborative skills.",
    tech: ["C#", ".NET Core", "REST APIs", "React", "TypeScript", "PostgreSQL"],
  },
];

export const projects = [
  {
    name: "Training Management System",
    tagline: "Clean Architecture REST API · ASP.NET Core 8",
    description:
      "A full-featured RESTful API for managing training courses, trainees, trainers, enrollments, attendance, and grades. Built with Clean Architecture (4 layers: Domain, Application, Infrastructure, API) ensuring separation of concerns and long-term scalability.",
    problem:
      "Training organizations needed a structured backend system to manage courses, enrollment workflows, attendance tracking, and grading — all in one reliable API.",
    solution:
      "Designed and built a Clean Architecture ASP.NET Core 8 API with JWT authentication, EF Core + Dapper for data access, AutoMapper for object mapping, and Swagger for full API documentation.",
    tech: ["ASP.NET Core 8", "C#", "Clean Architecture", "Entity Framework Core", "Dapper", "SQL Server", "JWT Auth", "AutoMapper", "Swagger"],
    highlights: [
      "4-layer Clean Architecture: Domain / Application / Infrastructure / API",
      "JWT Bearer authentication with BCrypt password hashing",
      "EF Core migrations + Dapper for raw SQL performance",
      "Full CRUD for courses, trainees, trainers, enrollments, attendance & grades",
      "Automatic DB seeding on first run",
      "Global exception middleware + ApiResponse<T> wrapper",
    ],
    github: "https://github.com/Unlimited-Annovaition/Trainingsys",
    live: null,
    featured: true,
    icon: "GraduationCap",
    color: "#6366f1",
  },
  {
    name: "Task Manager",
    tagline: "Angular · TypeScript · Bilingual (EN/AR)",
    description:
      "A fully functional task management app built to master Angular core concepts. Features CRUD operations, reactive form validation, search & filter, and a custom-built bilingual translation system (English/Arabic with RTL support) — no heavy libraries, built from scratch.",
    problem:
      "Needed a hands-on project to solidify Angular skills: components, routing, services, reactive forms, and custom pipes.",
    solution:
      "Built a complete task manager with LocalStorage persistence, custom Language Service + Pipe for EN/AR switching, and pure CSS styling — deliberately avoiding UI frameworks to strengthen fundamentals.",
    tech: ["Angular", "TypeScript", "HTML", "CSS", "Reactive Forms", "LocalStorage"],
    highlights: [
      "Full CRUD: add, edit, view details, delete tasks",
      "Reactive Forms with validation",
      "Search by title + filter by status (To Do / In Progress / Done)",
      "Custom bilingual translation (English ↔ Arabic) with RTL direction",
      "Zero UI frameworks — pure CSS throughout",
      "Deployed live on Vercel",
    ],
    github: "https://github.com/Unlimited-Annovaition/Task_Management",
    live: "https://task-management-silk-alpha-16.vercel.app/tasks",
    featured: true,
    icon: "CheckSquare",
    color: "#818cf8",
  },
  {
    name: "Suqya",
    tagline: "Full-Stack MERN · Water Donation Platform",
    description:
      "A full-stack MERN web application enabling water donation campaigns. Features a rich donor dashboard, Redux Toolkit state management, Formik forms with validation, and seamless cloud deployment across Vercel (frontend) + Render (backend) + MongoDB Atlas.",
    problem:
      "Water charity initiatives lacked a modern, user-friendly digital platform for donors to contribute and track impact.",
    solution:
      "Built end-to-end: React frontend with Redux Toolkit and Formik, Node.js/Express REST API backend, MongoDB Atlas cloud database — fully deployed and accessible.",
    tech: ["React", "Node.js", "Express", "MongoDB", "Redux Toolkit", "Formik", "Vercel", "Render", "MongoDB Atlas"],
    highlights: [
      "Donor dashboard with campaign tracking",
      "Redux Toolkit for global state management",
      "Formik + Yup for form validation",
      "REST API with Express + MongoDB Atlas",
      "Frontend deployed on Vercel, backend on Render",
      "Separate repos for frontend & backend",
    ],
    github: "https://github.com/aissar-eftaiha/Suqya-client",
    live: "https://suqya-client.vercel.app/",
    featured: true,
    icon: "Droplets",
    color: "#38bdf8",
  },
];

export const education = [
  {
    degree: "Bachelor's Degree in Software Engineering",
    institution: "Al-Balqa Applied University",
    period: "2022 – 2026",
    location: "Jordan",
  },
];

export const certifications = [
  {
    name: "MERN Stack Development Certificate",
    issuer: "Digital Opportunity Trust (DOT) Jordan",
    year: "2026",
    hours: "105 Hours",
  },
];
