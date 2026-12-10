/**
 * Single source of truth for all personal content on the site.
 * Edit this file to update the portfolio — components only render it.
 */

export const profile = {
  name: "Nguyễn Thị Anh Thư",
  shortName: "Anh Thư",
  initials: "AT",
  role: "Marketing Executive",
  location: "Ho Chi Minh City, Vietnam",
  flag: "🇻🇳",
  email: "nguyenthianhthu.work@gmail.com",
  phone: "+84336911240",
  phoneDisplay: "+84 336 911 240",
  linkedin: "https://linkedin.com/in/ntathu/",
  /** Set to an image path in /public (e.g. "/avatar.jpg") to replace the initials avatar. */
  avatar: null as string | null,

  seo: {
    title: "Nguyễn Thị Anh Thư — Marketing Executive",
    description:
      "Dynamic, results-driven Marketing Executive with nearly 3 years of experience in international enterprises in HCMC. Fluent in English with a Bachelor's in International Business.",
  },

  hero: {
    roles: [
      "Marketing Executive",
      "Trade & Digital Marketing",
      "Project & Event Management",
      "MBA Candidate",
    ],
    summary:
      "I'm a dynamic and results-driven Gen-Z Marketing Executive with nearly 3 years of experience in international enterprises in HCMC. Fluent in English and holding a Bachelor's degree in International Business, I bring a global perspective and creative flair to every campaign.",
    stats: [
      { value: 3, decimals: 0, prefix: "~", suffix: "", label: "Years of experience" },
      { value: 6, decimals: 0, prefix: "", suffix: "", label: "Professional certificates" },
      { value: 6, decimals: 1, prefix: "", suffix: "", label: "IELTS Academic band" },
    ],
  },

  skills: [
    { name: "Project Management", color: "#f59e0b" },
    { name: "Event Planning", color: "#f97316" },
    { name: "Trade Marketing", color: "#f43f5e" },
    { name: "Digital Marketing", color: "#a855f7" },
    { name: "Multi-channel Campaigns", color: "#3b82f6" },
    { name: "Social Media Ads", color: "#06b6d4" },
    { name: "Google Ads", color: "#22c55e" },
    { name: "Email Marketing", color: "#eab308" },
    { name: "A/B Testing", color: "#ec4899" },
    { name: "Cross-cultural Collaboration", color: "#14b8a6" },
    { name: "Negotiation & Persuasion", color: "#8b5cf6" },
    { name: "Vector Graphics", color: "#f472b6" },
    { name: "English — IELTS 6.0", color: "#60a5fa" },
  ],

  experience: [
    {
      date: "2022 — Present",
      title: "Marketing Executive",
      company: "International Enterprise (HCMC)",
      current: true,
      achievements: [
        "Collaborated with cross-cultural teams and international clients to deliver impactful strategies.",
        "Led project management and event planning across trade and digital marketing initiatives.",
        "Developed and executed multi-channel marketing campaigns aligned to business goals.",
      ],
    },
  ],

  projects: [
    {
      title: "Product Launch Campaign",
      description:
        "Designed and executed a cross-channel funnel (Social / Google / Email) to drive qualified leads and brand awareness.",
      visual: "funnel" as const,
      tags: ["Social Ads", "Google Ads", "Email Marketing", "Lead Generation"],
    },
    {
      title: "Ads Performance Optimization",
      description:
        "Restructured ad accounts and ran A/B tests on creatives and audiences to improve conversion efficiency.",
      visual: "ab-test" as const,
      tags: ["A/B Testing", "Account Structure", "Audience Targeting", "Conversion"],
    },
  ],

  about: [
    "Hi, I'm <strong>Nguyễn Thị Anh Thư</strong> — a dynamic, results-driven Marketing Executive. I focus on <strong>project management, event planning, and trade & digital marketing</strong>, collaborating with cross-cultural teams to create measurable impact.",
    "With a strong track record of working with <strong>international clients</strong>, I specialize in developing and executing impactful marketing strategies.",
    "I bring a global perspective and creative flair to every campaign, leveraging <strong>data-driven execution and continuous optimization</strong> to help businesses grow sustainably.",
  ],

  education: [
    {
      degree: "Master of Business Administration",
      institution: "University of Economics — The University of Da Nang (DUE)",
      short: "DUE",
      date: "Sept 2025 — Present",
      current: true,
      details: [] as string[],
    },
    {
      degree: "Bachelor of International Business",
      institution: "University of Finance - Marketing (UFM)",
      short: "UFM",
      date: "Graduated 2023",
      current: false,
      details: ["Advanced Program", "Degree classification: Good"],
    },
  ],

  certificates: [
    {
      name: "IELTS Academic — Band 6.0",
      issuer: "IDP · British Council",
      date: "May 2024",
      detail: "CEFR level B2",
      preview: "/certificates/previews/ielts.webp",
      file: "/certificates/ielts-test-report.jpg",
      verify: null as string | null,
    },
    {
      name: "Vector Graphic Basics",
      issuer: "Design Anthropology School",
      date: "Sep 2023",
      detail: "Course completion",
      preview: "/certificates/previews/das-vector-graphic-basics.webp",
      file: "/certificates/das-vector-graphic-basics.jpg",
      verify: null,
    },
    {
      name: "Negotiation & Persuasion",
      issuer: "RSM Vietnam · RSM Campus",
      date: "Jul 2023",
      detail: "Certificate of completion",
      preview: "/certificates/previews/rsm-negotiation-persuasion.webp",
      file: "/certificates/rsm-negotiation-persuasion.pdf",
      verify: null,
    },
    {
      name: "Women in Leadership — Supercharge Your Conversations",
      issuer: "RSM Vietnam · RSM Campus",
      date: "Jul 2023",
      detail: "Certificate of completion",
      preview: "/certificates/previews/rsm-women-in-leadership.webp",
      file: "/certificates/rsm-women-in-leadership.pdf",
      verify: null,
    },
    {
      name: "Marketing in a Digital World",
      issuer: "University of Illinois · Coursera",
      date: "Sep 2021",
      detail: "Online course certificate",
      preview: "/certificates/previews/illinois-marketing-digital-world.webp",
      file: "/certificates/illinois-marketing-digital-world.pdf",
      verify: "https://coursera.org/verify/BXMLF4VQ9J9C",
    },
    {
      name: "Foundations of Project Management",
      issuer: "Google · Coursera",
      date: "2021",
      detail: "Online course certificate",
      preview: "/certificates/previews/google-project-management.webp",
      file: "/certificates/google-project-management.pdf",
      verify: "https://coursera.org/verify/UQE538KQAFM7",
    },
  ],
}

export type Profile = typeof profile
