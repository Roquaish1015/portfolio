import { title } from "framer-motion/client";
import { link } from "framer-motion/m";

export const portfolioData = {
  personal: {
    name: "Md Roqais Iqbal",
    title: ["AI & Machine Learning Engineer", "Software Developer"],
    professionalSummary: "Computer Science Engineering student passionate about Artificial Intelligence, Software Development, and building real-world applications.",
    email: "mdroquaishiqbal1015@gmail.com",
    mobile: "+91 8709211181",
    github: "https://github.com/Roquaish1015",
    linkedin: "https://www.linkedin.com/in/roqais-iqbal-86bab1326",
  },
  education: [
    {
      degree: "B.Tech Computer Science Engineering (AI & ML)",
      institution: "IILM University",
      period: "2023–2027",
      icon: "🎓",
    },
    {
      degree: "Diploma in Computer Science Engineering",
      institution: "Mansarovar Global University",
      period: "2021–2023",
      icon: "📜",
    },
    {
      degree: "10th Grade (Secondary School)",
      institution: "Rose Mary Land School",
      period: "2020–2021",
      icon: "🏫",
    },
  ],
  experience: [
    {
      role: "Software Development Intern",
      company: "Code Alpha",
      period: "June 2025 – July 2025",
      description:
        "Worked on developing software solutions and contributed to the engineering team's goals. Gained hands-on experience in full-stack development and modern tech stacks.",
    },
  ],
  projects: [
  {
    id: "complaint-tracker",
    title: "Complaint Tracker & Issue Management System",
    icon: "BugTracker",
    thumbnail: "dashboard",

    problem:
      "Organizations struggle to effectively track and manage user complaints, leading to delayed resolutions.",

    solution:
      "Developed a comprehensive dashboard and issue-tracking system for managing complaints seamlessly.",

    features: [
      "Real-time issue tracking",
      "Role-based access control",
      "Automated notification system",
      "Analytics and reporting dashboard",
    ],

    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
    ],

    challenges:
      "Handling real-time data synchronization efficiently across multiple active users.",

    results:
      "Improved issue resolution speed by 40% and enhanced overall organizational transparency.",

    liveDemo: "https://complain-tracker.netlify.app/",

    github: "https://github.com/Roquaish1015/Complaint-Tracker",
  },

  {
    id: "blockchain-verification",
    title: "Blockchain Certificate Verification System",
    icon: "Shield",
    thumbnail: "blockchain",

    problem:
      "High rate of forged educational certificates makes it difficult for employers to verify credentials.",

    solution:
      "Built a decentralized application using blockchain technology to issue and verify certificates immutably.",

    features: [
      "Immutable certificate issuance",
      "One-click public verification",
      "Smart contract integration",
      "Secure student identity mapping",
    ],

    techStack: [
      "Solidity",
      "Ethereum",
      "React",
      "Web3.js",
      "IPFS",
    ],

    challenges:
      "Optimizing gas fees for certificate issuance and ensuring a seamless user experience for non-crypto natives.",

    results:
      "Successfully processed over 1,000 verifiable certificates in the beta phase.",

    liveDemo: "https://cozy-sherbet-5c47d1.netlify.app/",

    github: "https://github.com/Roquaish1015/blockchain-verification",
  },
],
  skills: [
    { name: "Java", icon: "☕" },
    { name: "JavaScript", icon: "⚡" },
    { name: "HTML", icon: "🌐" },
    { name: "CSS", icon: "🎨" },
    { name: "SQL", icon: "🗄️" },
    { name: "Git", icon: "🔀" },
    { name: "GitHub", icon: "🐙" },
    { name: "Blockchain", icon: "⛓️" },
    { name: "AI/ML", icon: "🤖" },
    { name: "Responsive Design", icon: "📱" },
    { name: "React", icon: "⚛️" },
    { name: "Tailwind CSS", icon: "💨" },
  ],
  certifications: [
  {
    title: "Hands-on Scikit-learn for Machine Learning",
    issuer: "Infosys Springboard",
    date: "May 2025",
    link: "https://drive.google.com/file/d/1qexU-JBlQPVEujm0Tm562c1-ZFMtfknk/view?usp=drive_link"
  },
  {
    title: "Learn Artificial Intelligence with TensorFlow",
    issuer: "Infosys Springboard",
    date: "May 2025",
    link: "https://drive.google.com/file/d/1J9M2tv0QZJkZfzjYrofY32y-LU8ErywI/view?usp=drive_link"
  },
  {
    title: "AWS Academy Machine Learning Foundations",
    issuer: "AWS Academy",
    date: "February 2025",
    link: "https://www.credly.com/go/7fZJbHZ6"
  },
  {
    title: "Generative AI for Beginners",
    issuer: "Great Learning",
    date: "October 2024",
    link: "https://www.mygreatlearning.com/certificate/BIKORPOZ"
  }
]
};
