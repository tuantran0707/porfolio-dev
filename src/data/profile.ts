/**
 * Single source of truth for all personal content on the site.
 * Edit this file to update the portfolio — components only render it.
 * Source: Resume-Anh Thu-Marketing Executive.pdf
 */

export const profile = {
  name: "Nguyễn Thị Anh Thư",
  nameLines: ["Nguyễn Thị", "Anh Thư"],
  shortName: "Anh Thư",
  initials: "AT",
  role: "Marketing Executive",
  location: "Da Nang City, Vietnam",
  relocation: "Relocated to Da Nang City",
  flag: "🇻🇳",
  email: "nguyenthianhthu.work@gmail.com",
  phone: "+84336911240",
  phoneDisplay: "0336 911 240",
  linkedin: "https://www.linkedin.com/in/ntathu/",
  cv: "/cv/Nguyen-Thi-Anh-Thu-CV.pdf",
  /** Round avatar used in cards. Set to null to fall back to initials. */
  avatar: "/images/avatar.webp" as string | null,
  /** Large portrait used on the first screen. */
  portrait: "/images/hero-portrait.webp",

  seo: {
    title: "Nguyễn Thị Anh Thư — Marketing Executive & Growth Marketer",
    description:
      "Growth-driven Marketing Executive with 4 years of experience across banking, audit & consulting and real estate. Integrated campaigns, events and employer branding — now based in Da Nang.",
  },

  hero: {
    headline: ["Marketing Executive", "& Growth Marketer."],
    // `**text**` is rendered as a highlight.
    intro:
      "A growth-driven marketer turning **integrated campaigns**, events and brand stories into **measurable results** — now based in Da Nang and bringing 4 years of banking, consulting and corporate experience to your brand.",
    marquee: ["Growth Marketing", "Integrated Campaigns", "Event Planning", "Employer Branding", "Brand Storytelling"],
  },

  impact: [
    { value: 4, decimals: 0, prefix: "", suffix: "+", label: "Years in marketing", note: "Local & international companies" },
    { value: 2603, decimals: 0, prefix: "", suffix: "", label: "New accounts in 8 weeks", note: "“Chào bạn mới, quà phơi phới” campaign" },
    { value: 1.2, decimals: 1, prefix: "", suffix: "M", label: "Facebook reach", note: "with 25K+ engagements" },
    { value: 10, decimals: 0, prefix: "", suffix: "+", label: "Campaigns with VNPAY", note: "Digital banking on Vietbank Digital" },
    { value: 30, decimals: 0, prefix: "", suffix: "+", label: "Seminars & webinars", note: "100+ participants each" },
    { value: 30, decimals: 0, prefix: "+", suffix: "%", label: "Follower growth", note: "In three months at TMA Solutions" },
  ],

  skills: [
    { name: "Growth Marketing", color: "#f26a1b" },
    { name: "Integrated Campaigns", color: "#f59e0b" },
    { name: "Event Planning", color: "#f43f5e" },
    { name: "Employer Branding", color: "#a855f7" },
    { name: "Internal Communications", color: "#3b82f6" },
    { name: "PR & Media Relations", color: "#06b6d4" },
    { name: "Content Creation", color: "#22c55e" },
    { name: "Email Marketing", color: "#eab308" },
    { name: "Social Media", color: "#ec4899" },
    { name: "POSM", color: "#14b8a6" },
    { name: "Market Research", color: "#8b5cf6" },
    { name: "Partnership Management", color: "#f97316" },
  ],

  tools: [
    { name: "Canva", color: "#00c4cc" },
    { name: "CapCut", color: "#a3a3a3" },
    { name: "Camtasia", color: "#22c55e" },
    { name: "Adobe Illustrator", color: "#ff9a00" },
    { name: "Mailchimp", color: "#ffe01b" },
    { name: "Meta Business Suite", color: "#0866ff" },
    { name: "Campaign Manager", color: "#0a66c2" },
    { name: "Microsoft Teams", color: "#6264a7" },
    { name: "Google Meet", color: "#00ac47" },
    { name: "Cognito Forms", color: "#f97316" },
  ],

  experience: [
    {
      date: "Jan 2026 — Present",
      title: "Employer Branding Executive",
      company: "BHS Central Vietnam Real Estate JSC",
      logo: "/images/logos/bhs-group.png",
      logoBg: "#0b2f45",
      location: "Da Nang",
      current: true,
      highlights: [
        "Develop and implement internal communication plans that promote corporate culture and strengthen employee engagement.",
        "Create recruitment content for the Facebook Fanpage and TikTok, showcasing the workplace, culture and employer brand.",
        "Organize training programs, recognition activities, internal competitions and corporate events.",
      ],
      featured: {
        label: "Key achievement",
        title: "Internal sales ranking website",
        text: "Built a website that visualizes sales performance and encourages healthy competition across the sales team.",
        link: "https://ranking-bhsmientrung.bhsgroup.vn/",
        linkLabel: "Visit the site",
      },
    },
    {
      date: "Sep 2024 — Sep 2025",
      title: "Project Marketing Specialist",
      company: "Vietbank — Head Office",
      logo: "/images/logos/vietbank.png",
      logoBg: "#ffffff",
      location: "Ho Chi Minh City",
      current: false,
      highlights: [
        "Collaborated with VNPAY on 10+ campaigns promoting digital banking features on the Vietbank Digital app.",
        "Executed integrated campaigns across in-app, OTT, social media, email marketing and POSM.",
        "Supported the launch of Vietbank DigiBiz, a digital financial platform for SMEs, and planned campaigns for business savings, payment accounts, loans and preferential-rate programs.",
        "Organized seminars and customer appreciation events across provinces to grow brand awareness and partner relationships.",
      ],
      featured: {
        label: "Featured campaign",
        title: "“Chào bạn mới, quà phơi phới”",
        text: "2,603 new accounts in 8 weeks, 1.2M Facebook reach and 25K+ engagements — lifting usage of digital banking features on Vietbank Digital.",
        link: null as string | null,
        linkLabel: "",
      },
    },
    {
      date: "Jan 2023 — Jun 2024",
      title: "Marketing Assistant",
      company: "RSM Vietnam Auditing & Consulting",
      logo: "/images/logos/rsm.png",
      logoBg: "#ffffff",
      location: "Ho Chi Minh City",
      current: false,
      highlights: [
        "Organized 30+ seminars and webinars with 100+ participants each — from ideation and planning to execution and post-event evaluation.",
        "Co-organized events with EuroCham, AmCham, BritCham, VNHR, CFO Vietnam, VSIP and Amata, expanding the firm's professional network.",
        "Built integrated communication plans across Facebook, LinkedIn, email and website; produced POSM, key visuals and event recap videos.",
        "Wrote and published bilingual articles on Vietnam Investment Review (VIR).",
      ],
      featured: {
        label: "Featured event",
        title: "Tax in Motion 2023 × EuroCham",
        text: "Timely tax-regulation updates for nearly 100 representatives of foreign-invested enterprises.",
        link: null,
        linkLabel: "",
      },
    },
    {
      date: "Aug 2022 — Dec 2022",
      title: "Marketing Intern",
      company: "RSM Vietnam Auditing & Consulting",
      logo: "/images/logos/rsm.png",
      logoBg: "#ffffff",
      location: "Ho Chi Minh City",
      current: false,
      highlights: [
        "Managed social media content in line with brand guidelines across platforms.",
        "Supported internal events and webinars, from logistics to on-site operations.",
        "Developed email content and tracked campaign performance in Mailchimp.",
        "Researched the Big4 and major consulting firms to inform content direction and brand strategy.",
      ],
      featured: null,
    },
    {
      date: "May 2022 — Jul 2022",
      title: "Marketing Collaborator",
      company: "TMA Solutions",
      logo: "/images/logos/tma-solutions.png",
      logoBg: "#ffffff",
      location: "Ho Chi Minh City",
      current: false,
      highlights: [
        "Researched competitors in sustainable building solutions — smart, safe and health-conscious living and green energy.",
        "Created daily social content that grew followers by 30% in three months.",
      ],
      featured: null,
    },
  ],

  campaigns: [
    {
      title: "“Chào bạn mới, quà phơi phới”",
      org: "Vietbank × VNPAY",
      date: "Apr — Jun 2025",
      image: "/images/campaigns/vietbank-chao-ban-moi.webp",
      visual: null as "leaderboard" | null,
      description:
        "Account-acquisition campaign for the Vietbank Digital app, run across in-app, social, OTT and email to turn new users into active digital-banking customers.",
      metrics: [
        { value: "2,603", label: "new accounts in 8 weeks" },
        { value: "1.2M", label: "Facebook reach" },
        { value: "25K+", label: "engagements" },
      ],
      tags: ["Acquisition", "Social", "In-app", "OTT"],
      link: null as string | null,
      linkLabel: "",
    },
    {
      title: "Vietbank DigiBiz launch",
      org: "Vietbank — SME banking",
      date: "Jul 2025",
      image: "/images/campaigns/vietbank-digibiz-launch.webp",
      visual: null,
      description:
        "Organized the 03/07/2025 launch event for DigiBiz, Vietbank's digital platform for SMEs, attended by the Board of Directors and strategic partner VNPAY — a milestone in the bank's digital transformation.",
      metrics: [
        { value: "BOD", label: "& VNPAY in attendance" },
        { value: "SMEs", label: "target segment" },
      ],
      tags: ["Product launch", "Event", "B2B"],
      link: "https://tuoitre.vn/vietbank-chinh-thuc-ra-mat-nen-tang-so-danh-cho-doanh-nghiep-20250704091848378.htm",
      linkLabel: "Read on Tuổi Trẻ",
    },
    {
      title: "Tax in Motion 2023",
      org: "RSM Vietnam × EuroCham",
      date: "2023",
      image: "/images/campaigns/rsm-tax-in-motion-2023.webp",
      visual: null,
      description:
        "Co-organized a tax-update event with EuroCham for foreign-invested enterprises, strengthening RSM Vietnam's engagement with the international business community.",
      metrics: [
        { value: "~100", label: "FDI representatives" },
        { value: "30+", label: "events run at RSM" },
      ],
      tags: ["B2B event", "Partnerships", "FDI"],
      link: null,
      linkLabel: "",
    },
    {
      title: "Sales ranking website",
      org: "BHS Central Vietnam",
      date: "2026",
      image: null as string | null,
      visual: "leaderboard" as const,
      description:
        "Built an internal website that visualizes sales performance and turns it into a live leaderboard, encouraging healthy competition within the sales team.",
      metrics: [],
      tags: ["Employer branding", "Internal comms", "Engagement"],
      link: "https://ranking-bhsmientrung.bhsgroup.vn/",
      linkLabel: "Visit the site",
    },
  ],

  press: [
    {
      title: "What might the Vietnamese economy look like in 2023?",
      outlet: "Vietnam Investment Review",
      image: "/images/press/vir-vietnam-economy-2023.webp",
      link: "https://vir.com.vn/what-might-the-vietnamese-economy-look-like-in-2023-98936.html",
    },
    {
      title: "Đà Nẵng hợp tác với Công ty RSM để đẩy mạnh thu hút đầu tư",
      outlet: "Báo Đầu Tư",
      image: "/images/press/baodautu-da-nang-rsm.webp",
      link: "https://baodautu.vn/da-nang-hop-tac-voi-cong-ty-rsm-de-day-manh-thu-hut-dau-tu-d187731.html",
    },
  ],

  about: [
    "Hi, I'm <strong>Nguyễn Thị Anh Thư</strong> — a Marketing Executive with <strong>4 years of experience</strong> across banking, audit & consulting, technology and real estate, working with both local and international companies.",
    "I've launched digital-banking campaigns with <strong>VNPAY</strong>, run <strong>30+ seminars and webinars</strong> alongside EuroCham, AmCham and BritCham, and published bilingual articles on Vietnam Investment Review.",
    "After building my career in Ho Chi Minh City, I <strong>relocated to Da Nang in 2025</strong>, where I now lead employer branding — and I'm always looking for the next story worth telling.",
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
      details: ["Advanced Program", "Classification: Good"],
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
