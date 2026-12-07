import servdImg from "@/assets/servd.jpeg";
import coinerImg from "@/assets/coiner.jpeg";

export const skillsData = [
  {
    id: 1,
    category: "Frontend Development",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      { name: "HTML5", icon: "Code2" },
      { name: "CSS3", icon: "Palette" },
      { name: "JavaScript", icon: "FileCode" },
      { name: "TypeScript", icon: "FileCode2" },
      { name: "React.js", icon: "Atom" },
      { name: "Next.js", icon: "Layers" },
      { name: "Tailwind CSS", icon: "Wind" },
      { name: "Shadcn UI", icon: "Component" },
    ],
  },
  {
    id: 2,
    category: "Backend Development",
    description: "Developing APIs and server-side application logic.",
    skills: [
      { name: "Node.js", icon: "Server" },
      { name: "Express.js", icon: "Network" },
      { name: "REST API", icon: "Globe" },
      { name: "JWT Authentication", icon: "ShieldCheck" },
      { name: "Clerk", icon: "Lock" },
    ],
  },
  {
    id: 3,
    category: "Database & Storage",
    description: "Managing application data and database operations.",
    skills: [
      { name: "MongoDB", icon: "Database" },
      { name: "PostgreSQL", icon: "Database" },
      { name: "Supabase", icon: "Database" },
      { name: "Strapi", icon: "Database" },
    ],
  },
  {
    id: 4,
    category: "Tools & Technologies",
    description: "Tools that improve development and collaboration.",
    skills: [
      { name: "Git", icon: "GitBranch" },
      { name: "GitHub", icon: "Github" },
      { name: "VS Code", icon: "Code" },
      { name: "Postman", icon: "Send" },
      { name: "Vercel", icon: "Triangle" },
      { name: "npm", icon: "Package" },
    ],
  },
  {
    id: 5,
    category: "Currently Exploring",
    description: "Technologies I'm learning to expand my skill set.",
    skills: [
      { name: "Docker", icon: "Container" },
      { name: "Redis", icon: "Database" },
      { name: "AWS", icon: "Cloud" },
      { name: "System Design", icon: "Workflow" },
    ],
  },
];




export const projectsData = [
  {
    id: 1,
    title: "Servd",
    category: "Full Stack Development",
    description:
      "An intelligent recipe and pantry management platform that helps users manage ingredients, discover personalized recipes, and reduce food waste.",
    image: servdImg,
    technologies: [
      "Next.js",
      "Tailwind CSS",
      "Strapi",
      "Clerk",
      "Gemini AI",
    ],
    features: [
      "AI-powered recipe recommendations",
      "Smart pantry management",
      "Ingredient scanning",
      "User authentication",
    ],
    github: "https://github.com/Bidyasagar1435/Servd",
    live: "https://servd-recipes.vercel.app/",
    featured: true,
  },

  {
    id: 2,
    title: "Grocery Store",
    category: "MERN Stack Development",
    description:
      "An online grocery shopping platform where customers can explore products, manage their carts, and place orders while admins manage inventory.",
    image: "/images/projects/grocery.png",
    technologies: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tailwind CSS",
    ],
    features: [
      "User authentication with OTP",
      "Product management",
      "Shopping cart",
      "Order management",
    ],
    github: "https://github.com/your-username/grocery-store",
    live: "https://your-grocery-demo.vercel.app",
    featured: true,
  },

  {
    id: 3,
    title: "COINER",
    category: "Frontend Development",
    description:
      "A cryptocurrency dashboard that displays real-time market information, coin prices, market capitalization, and cryptocurrency trends.",
    image: coinerImg,
    technologies: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "REST API",
      "Chart.js",
    ],
    features: [
      "Real-time cryptocurrency prices",
      "Market overview",
      "Interactive price charts",
      "Cryptocurrency search",
    ],
    github: "https://github.com/Bidyasagar1435/coiner",
    live: "https://your-crypto-demo.vercel.app",
    featured: false,
  },

  {
    id: 4,
    title: "Developer Portfolio",
    category: "Frontend Development",
    description:
      "A modern and interactive developer portfolio showcasing my technical skills, projects, experience, and journey as a full-stack developer.",
    image: "/images/projects/portfolio.png",
    technologies: [
      "React",
      "Tailwind CSS",
      "Motion",
      "GSAP",
      "Lucide React",
    ],
    features: [
      "Responsive design",
      "Smooth animations",
      "Project showcase",
      "Contact section",
    ],
    github: "https://github.com/your-username/portfolio",
    live: "https://your-portfolio.vercel.app",
    featured: false,
  },
];

export const educationData = [
  {
    id: 1,
    institution: "Utkal University, Bhubaneswar, Odisha",
    degree: "Bachelor's in Computer Science",
    period: "2023 - 2026",
    grade: "7.01 CGPA",
    description:
      "Bachelor's in Computer Science. Grounded in critical subjects including software engineering principles, algorithms, and system architecture.",
  },
];

export const contactData = {
  email: "bidyasagarsahu5@example.com",
  location: "Bhubaneswar, Odisha, India",
  availability: "Open to full-stack opportunities & collaborations",
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/Bidyasagar1435",
      handle: "@Bidyasagar1435",
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com",
      handle: "Bidyasagar Sahu",
    },
  ],
};
