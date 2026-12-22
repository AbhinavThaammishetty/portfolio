// Portfolio content — edit the values below to update your website.
// Do not rename the top-level keys unless you also update script.js.

const portfolioData = {
  profile: {
    name: "Thaammishetty Abhinav",
    title: "B.Tech CSE (Data Science) Student | Python | SQL | Data Analytics",
    summary:
      "Data Science student with knowledge of Python, SQL, data analysis and visualization, seeking an internship to apply these skills to real-world problems.",
  },

  contact: {
    email: "abhinavthaammishetty@gmail.com",
    github: "https://github.com/AbhinavThaammishetty",
    linkedin: "https://www.linkedin.com/in/abhinavthaammishetty",
  },

  education: [
    {
      institution: "Vaagdevi Engineering College",
      degree: "B.Tech CSE (Data Science)",
      period: "2024-2028 expected",
      score: "CGPA 7.50/10",
    },
    {
      institution: "KLE's Independent PU College",
      degree: "Class XII",
      period: "2024",
      score: "69%",
    },
    {
      institution: "Florence High School",
      degree: "Class X",
      period: "2022",
      score: "88.48%",
    },
  ],

  skills: [
    {
      category: "Languages",
      items: ["Python", "C", "Java", "SQL"],
    },
    {
      category: "Libraries",
      items: ["NumPy", "Pandas", "Matplotlib", "Seaborn"],
    },
    {
      category: "Data tools",
      items: ["Excel", "Power BI", "MySQL", "PostgreSQL"],
    },
    {
      category: "Generative AI and automation",
      items: ["ChatGPT", "Claude", "Google Gemini", "n8n"],
    },
    {
      category: "Core concepts",
      items: ["Data Structures", "OOP", "DBMS", "Operating Systems"],
    },
    {
      category: "Dev tools",
      items: ["Jupyter", "Git", "GitHub", "GitHub Actions"],
    },
    {
      category: "Web",
      items: ["HTML", "CSS", "JavaScript"],
    },
  ],

  internships: [
    {
      title: "IBM SkillsBuild AI Automation & Intelligent Solutions",
      organization: "BharatCares with AICTE and IBM SkillsBuild",
      period: "22 June to 31 July 2026",
      highlights: [
        "Explored AI automation tools and workflows.",
      ],
    },
  ],

  certifications: [
    {
      name: "SQL Basic",
      issuer: "HackerRank",
      date: "Aug 2026",
    },
    {
      name: "Excel Essential Training",
      issuer: "LinkedIn Learning",
      date: "Jul 2026",
    },
    {
      name: "Cyber Job Simulation",
      issuer: "Deloitte Forage",
      date: "May 2026",
    },
    {
      name: "Introduction to Data Science",
      issuer: "Infosys Springboard",
      date: "Feb 2026",
    },
    {
      name: "Basics of Python",
      issuer: "Infosys Springboard",
      date: "Jan 2026",
    },
  ],

  projects: [
    {
      title: "MediConnect",
      context: "Team project",
      date: "December 2026",
      description: "Web app for hospital appointments and records.",
      tags: [
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "JWT",
        "bcrypt",
        "Zod",
        "Jest",
        "Supertest",
      ],
      role: "Mainly back end: patient registration, JWT login, auth middleware, role-based redirects and their pages; admin creation of doctor accounts (API and form); daily slot availability for doctors; APIs for consultation records, prescriptions, in-app notifications, dashboard statistics and audit logging; automated tests.",
      note: "Built with AI-assisted development in Google Antigravity.",
      codeUrl: "https://github.com/Puli-Abhinav/mediconnect",
    },
  ],
};
