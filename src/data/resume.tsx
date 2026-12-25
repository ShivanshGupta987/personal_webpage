import { Icons } from "@/components/icons";
import {
  BriefcaseIcon,
  FolderGit2Icon,
  HomeIcon,
  MailIcon,
  UserIcon,
} from "lucide-react";

export const DATA = {
  name: "Shivansh Gupta",
  initials: "SG",
  url: "https://shivanshgupta.dev",
  location: "India",
  roles: ["AI Engineer", "Full-Stack Developer", "Competitive Programmer"],
  // Used only for the page's <meta> description / link previews (not shown on the page)
  description:
    "Shivansh Gupta - AI engineer, full-stack developer, and problem solver building practical products and research-driven systems.",
  aboutHeading:
    "Interested in the Intersection of Systems and Artificial Intelligence\nSolved 1500+ DSA problems",
  summary:
    "I am currently working at Ness Digital Engineering India as an AI Engineer. I have completed M.Tech. in Artificial Intelligence from IIT Gandhinagar and B.Tech. in Information Technology from NIT Raipur. One of my key projects is a two-part distributed systems build: a user-space AFS with caching and replication, and a coordinator-worker distributed prime finder layered on top of it.",
  avatarUrl: "",

  stats: [
    { value: "1500+", label: "DSA problems solved" },
    { value: "1746", label: "LeetCode max rating" },
    { value: "1582", label: "CodeChef max rating" },
  ],

  skills: [
    "C++",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "JWT",
    "SQL",
    "Git",
    "Problem Solving",
  ],
  coursework:
    "Computer Programming, Object Oriented Programming, Design and Analysis of Algorithms, Data Structures, DBMS, Operating System, System, Distributed System.",

  navbar: [
    { href: "/#hero", icon: HomeIcon, label: "Home" },
    { href: "/#about", icon: UserIcon, label: "About" },
    { href: "/#projects", icon: FolderGit2Icon, label: "Projects" },
    { href: "/#experience", icon: BriefcaseIcon, label: "Experience" },
    { href: "/#contact", icon: MailIcon, label: "Contact" },
  ],

  contact: {
    email: "sgupta121202@gmail.com",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://www.github.com/ShivanshGupta987",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/shivansh-gupta-2332371b8",
        icon: Icons.linkedin,
        navbar: true,
      },
    },
  },

  education: [
    {
      school: "Indian Institute of Technology Gandhinagar",
      href: "https://iitgn.ac.in",
      degree: "M.Tech. in Artificial Intelligence, CGPA 7.55/10",
      start: "2024",
      end: "2026",
    },
    {
      school: "National Institute of Technology Raipur",
      href: "https://nitrr.ac.in",
      degree: "B.Tech. in Information Technology, CGPA 8.05/10",
      start: "2020",
      end: "2024",
    },
    {
      school: "Government Inter College, Prayagraj",
      href: "",
      degree: "Class XII, 83.60%",
      start: "2017",
      end: "2018",
    },
    {
      school: "Government Inter College, Prayagraj",
      href: "",
      degree: "Class X, 83.80%",
      start: "2015",
      end: "2016",
    },
  ],

  projects: [
    {
      title: "MERN-GPT",
      category: "Full-stack AI chatbot",
      href: "https://github.com/ShivanshGupta987/mern-gpt",
      description:
        "A chatbot application with Gemini Pro integration, persistent chat history in MongoDB, conversation deletion, and JWT-based authentication.",
      technologies: ["React", "Material UI", "Node.js", "MongoDB", "JWT"],
    },
    {
      title: "URL Shortener App",
      category: "Utility product",
      href: "https://github.com/ShivanshGupta987/url-shortner",
      description:
        "A clean URL shortener that generates compact links and redirects users to the original destination through a React frontend and Node.js backend.",
      technologies: ["React", "Tailwind CSS", "Express.js", "MongoDB"],
    },
    {
      title: "Speech-based Depression Screening",
      category: "Research thesis",
      href: "",
      description:
        "Thesis work using wav2vec2 and LSTM units to condition on prior speaker data from RAVDESS, reaching close to 90% validation and test accuracy.",
      technologies: ["wav2vec2", "LSTM", "Speech ML", "RAVDESS"],
    },
    {
      title: "AFS + Distributed Prime Finder",
      category: "Distributed systems course project",
      href: "https://github.com/ShivanshGupta987/Distributed-File-System",
      description:
        "Implemented in C as a two-part system: a user-space AFS with whole-file caching and replication, plus a coordinator-worker prime finder with snapshots and recovery.\n\nIt also includes fault-tolerant snapshotting and recovery to resume work after failures.",
      technologies: ["C", "AFS", "Prime Finder", "RPC"],
    },
  ],

  responsibilities: [
    {
      title: "SME of Computer Science, Chegg India",
      start: "Oct 2021",
      end: "Jan 2022",
      description: "Solved selected OOP and algorithms problems.",
    },
    {
      title: "TA, ES 112-COMPUTING",
      start: "Jul 2024",
      end: "Nov 2024",
      description:
        "Graded exams for 380+ students and supported lab problem solving.",
    },
    {
      title: "TA, ES 114-PSDV",
      start: "Jan 2025",
      end: "Apr 2025",
      description: "Invigilated quizzes and exams.",
    },
  ],

  achievements: [
    { title: "CodeChef Starters 88", detail: "Global rank 196" },
    { title: "CodeChef Starters 112", detail: "Global rank 322" },
    { title: "JEE Main", detail: "AIR 17732, top 1.8%" },
    { title: "JEE Advanced", detail: "89/372 on first attempt" },
  ],

  profiles: [
    {
      name: "LeetCode",
      detail: "1746 max rating",
      url: "https://leetcode.com/codedguy/",
    },
    {
      name: "Codeforces",
      detail: "1076 max rating",
      url: "https://codeforces.com/profile/codedguy",
    },
    {
      name: "CodeChef",
      detail: "1582 max rating",
      url: "https://www.codechef.com/users/codedguy",
    },
    {
      name: "GFG",
      detail: "250+ problems",
      url: "https://auth.geeksforgeeks.org/user/sgupta121204",
    },
    {
      name: "Email",
      detail: "Get in touch",
      url: "mailto:sgupta121202@gmail.com",
    },
  ],
} as const;
