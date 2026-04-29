/* ============================================================
   LANGUAGE CONTEXT — Bilingual Support (English / Arabic)
   Handles language switching, RTL/LTR, and all site copy
   ============================================================ */

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Lang = "en" | "ar";

export interface SiteContent {
  // Nav
  nav: {
    about: string;
    skills: string;
    experience: string;
    projects: string;
    contact: string;
    cta: string;
  };
  // Hero
  hero: {
    badge: string;
    name: string;
    surname: string;
    tagline: string;
    btnSkills: string;
    btnContact: string;
    linkedin: string;
    floatBi: string;
    floatBiLabel: string;
    floatCp: string;
    floatCpLabel: string;
    scroll: string;
  };
  // About
  about: {
    sectionLabel: string;
    heading: string;
    p1: string;
    p2: string;
    stats: { value: string; label: string }[];
  };
  // Skills
  skills: {
    sectionLabel: string;
    heading: string;
    biTitle: string;
    cpTitle: string;
    toolsLabel: string;
    biSkills: { label: string; pct: number }[];
    cpSkills: { label: string; pct: number; color: string }[];
  };
  // Experience
  experience: {
    sectionLabel: string;
    heading: string;
    timeline: {
      year: string;
      role: string;
      org: string;
      type: string;
      desc: string;
      tags: string[];
    }[];
  };
  // Projects
  projects: {
    sectionLabel: string;
    heading: string;
    featuredLabel: string;
    featuredTitle: string;
    featuredDesc: string;
    items: {
      title: string;
      category: string;
      desc: string;
      tags: string[];
    }[];
  };
  // Contact
  contact: {
    sectionLabel: string;
    heading: string;
    subtext: string;
    linkedinLabel: string;
    emailLabel: string;
    formName: string;
    formNamePlaceholder: string;
    formEmail: string;
    formEmailPlaceholder: string;
    formMessage: string;
    formMessagePlaceholder: string;
    formSubmit: string;
    sentTitle: string;
    sentDesc: string;
  };
  // Footer
  footer: {
    copy: string;
  };
}

const EN: SiteContent = {
  nav: {
    about: "About",
    skills: "Skills",
    experience: "Experience",
    projects: "Projects",
    contact: "Contact",
    cta: "Hire Me",
  },
  hero: {
    badge: "Power BI Specialist & Competitive Programmer",
    name: "Ahmed",
    surname: "Elbanan",
    tagline:
      "Transforming raw data into strategic insights. Solving algorithmic challenges with precision. MTI University graduate passionate about data intelligence and competitive programming.",
    btnSkills: "View My Skills",
    btnContact: "Get In Touch",
    linkedin: "LinkedIn",
    floatBi: "Power BI",
    floatBiLabel: "Expert",
    floatCp: "Competitive",
    floatCpLabel: "Coder",
    scroll: "SCROLL",
  },
  about: {
    sectionLabel: "About Me",
    heading: "Data-driven.\nAlgorithm-sharp.",
    p1: "I'm Ahmed Elbanan, a Power BI Specialist and Competitive Programmer from the Modern University for Technology & Information (MTI) in Cairo, Egypt. I bridge the gap between raw data and meaningful business decisions through elegant visualizations and analytical thinking.",
    p2: "My passion for competitive programming has sharpened my problem-solving skills, enabling me to approach data challenges with algorithmic precision. Whether it's designing interactive Power BI dashboards or optimizing complex algorithms, I bring both creativity and rigor to every project.",
    stats: [
      { value: "MTI", label: "University" },
      { value: "Power BI", label: "Specialist" },
      { value: "CP", label: "Competitive Prog." },
      { value: "Cairo", label: "Egypt" },
    ],
  },
  skills: {
    sectionLabel: "Expertise",
    heading: "Skills & Tools",
    biTitle: "Power BI & Data Analytics",
    cpTitle: "Competitive Programming",
    toolsLabel: "Tools & Technologies",
    biSkills: [
      { label: "Power BI Desktop", pct: 92 },
      { label: "DAX Formulas", pct: 88 },
      { label: "Power Query (M)", pct: 85 },
      { label: "Data Modeling", pct: 87 },
      { label: "Report Design", pct: 90 },
      { label: "Power BI Service", pct: 82 },
    ],
    cpSkills: [
      { label: "C++", pct: 88, color: "#D97706" },
      { label: "Python", pct: 82, color: "#D97706" },
      { label: "SQL", pct: 85, color: "#D97706" },
      { label: "Data Structures", pct: 90, color: "#D97706" },
      { label: "Algorithms", pct: 87, color: "#D97706" },
      { label: "Problem Solving", pct: 92, color: "#D97706" },
    ],
  },
  experience: {
    sectionLabel: "Journey",
    heading: "Experience & Education",
    timeline: [
      {
        year: "2024 – Present",
        role: "Power BI Specialist",
        org: "Freelance / Independent",
        type: "work",
        desc: "Designing and delivering interactive Power BI dashboards and reports for business clients. Specializing in DAX optimization, data modeling, and executive-level reporting.",
        tags: ["Power BI", "DAX", "Data Modeling", "Reporting"],
      },
      {
        year: "2024",
        role: "Competitive Programming",
        org: "ICPC & Online Judges",
        type: "achievement",
        desc: "Active participant in competitive programming contests including ICPC-style competitions. Solving algorithmic problems on Codeforces, LeetCode, and similar platforms with focus on data structures and graph algorithms.",
        tags: ["C++", "Algorithms", "Data Structures", "ICPC"],
      },
      {
        year: "2020 – 2024",
        role: "B.Sc. Computer Science",
        org: "Modern University for Technology & Information (MTI)",
        type: "education",
        desc: "Studied Computer Science with a focus on data analytics, algorithms, and software engineering. Developed strong foundations in both theoretical computer science and practical data analysis.",
        tags: ["Computer Science", "Data Analytics", "Algorithms"],
      },
    ],
  },
  projects: {
    sectionLabel: "Portfolio",
    heading: "Featured Projects",
    featuredLabel: "FEATURED",
    featuredTitle: "Data & Algorithms",
    featuredDesc:
      "Where Power BI dashboards meet competitive programming — turning data into decisions and problems into solutions.",
    items: [
      {
        title: "Sales Performance Dashboard",
        category: "Power BI",
        desc: "An interactive Power BI dashboard tracking KPIs, sales trends, and regional performance for a retail business. Features drill-through reports, custom DAX measures, and automated data refresh.",
        tags: ["Power BI", "DAX", "SQL Server", "Data Modeling"],
      },
      {
        title: "HR Analytics Report",
        category: "Power BI",
        desc: "Comprehensive HR analytics solution visualizing employee turnover, headcount trends, performance metrics, and diversity statistics. Delivered actionable insights for executive decision-making.",
        tags: ["Power BI", "Power Query", "Excel", "DAX"],
      },
      {
        title: "Competitive Programming Portfolio",
        category: "Algorithms",
        desc: "Collection of algorithmic solutions across data structures, dynamic programming, graph theory, and number theory. Solved 500+ problems on Codeforces and LeetCode with optimized time complexity.",
        tags: ["C++", "Algorithms", "Data Structures", "Graph Theory"],
      },
      {
        title: "Financial KPI Tracker",
        category: "Power BI",
        desc: "Real-time financial dashboard integrating multiple data sources to track revenue, expenses, profit margins, and budget variance. Includes forecasting models and trend analysis.",
        tags: ["Power BI", "DAX", "Azure", "Financial Modeling"],
      },
    ],
  },
  contact: {
    sectionLabel: "Let's Connect",
    heading: "Have a project\nin mind?",
    subtext:
      "Whether you need a Power BI dashboard, data analysis, or want to discuss a collaboration, I'd love to hear from you. Let's turn your data into insights.",
    linkedinLabel: "LinkedIn",
    emailLabel: "Email",
    formName: "YOUR NAME",
    formNamePlaceholder: "John Smith",
    formEmail: "EMAIL ADDRESS",
    formEmailPlaceholder: "john@company.com",
    formMessage: "MESSAGE",
    formMessagePlaceholder: "Tell me about your project or data challenge...",
    formSubmit: "Send Message",
    sentTitle: "Message Sent!",
    sentDesc: "Your email client should have opened. Looking forward to connecting!",
  },
  footer: {
    copy: `© ${new Date().getFullYear()} Ahmed Elbanan — Power BI Specialist & Competitive Programmer`,
  },
};

const AR: SiteContent = {
  nav: {
    about: "عني",
    skills: "المهارات",
    experience: "الخبرة",
    projects: "المشاريع",
    contact: "التواصل",
    cta: "تواصل معي",
  },
  hero: {
    badge: "متخصص Power BI & مبرمج تنافسي",
    name: "أحمد",
    surname: "البنان",
    tagline:
      "أحوّل البيانات الخام إلى رؤى استراتيجية، وأحل التحديات الخوارزمية بدقة عالية. خريج جامعة MTI، شغوف بذكاء البيانات والبرمجة التنافسية.",
    btnSkills: "استعرض مهاراتي",
    btnContact: "تواصل معي",
    linkedin: "لينكدإن",
    floatBi: "Power BI",
    floatBiLabel: "خبير",
    floatCp: "تنافسي",
    floatCpLabel: "مبرمج",
    scroll: "تمرير",
  },
  about: {
    sectionLabel: "عني",
    heading: "مدفوع بالبيانات.\nحاد في الخوارزميات.",
    p1: "أنا أحمد البنان، متخصص في Power BI ومبرمج تنافسي من جامعة MTI للتكنولوجيا والمعلومات الحديثة في القاهرة، مصر. أجسّر الفجوة بين البيانات الخام وقرارات الأعمال الذكية من خلال تصورات بصرية أنيقة وتفكير تحليلي عميق.",
    p2: "شغفي بالبرمجة التنافسية صقّل مهاراتي في حل المشكلات، مما يمكّنني من مواجهة تحديات البيانات بدقة خوارزمية. سواء كان الأمر يتعلق بتصميم لوحات Power BI التفاعلية أو تحسين الخوارزميات المعقدة، أجلب الإبداع والصرامة لكل مشروع.",
    stats: [
      { value: "MTI", label: "الجامعة" },
      { value: "Power BI", label: "متخصص" },
      { value: "CP", label: "برمجة تنافسية" },
      { value: "القاهرة", label: "مصر" },
    ],
  },
  skills: {
    sectionLabel: "الخبرات",
    heading: "المهارات والأدوات",
    biTitle: "Power BI وتحليل البيانات",
    cpTitle: "البرمجة التنافسية",
    toolsLabel: "الأدوات والتقنيات",
    biSkills: [
      { label: "Power BI Desktop", pct: 92 },
      { label: "صيغ DAX", pct: 88 },
      { label: "Power Query (M)", pct: 85 },
      { label: "نمذجة البيانات", pct: 87 },
      { label: "تصميم التقارير", pct: 90 },
      { label: "Power BI Service", pct: 82 },
    ],
    cpSkills: [
      { label: "C++", pct: 88, color: "#D97706" },
      { label: "Python", pct: 82, color: "#D97706" },
      { label: "SQL", pct: 85, color: "#D97706" },
      { label: "هياكل البيانات", pct: 90, color: "#D97706" },
      { label: "الخوارزميات", pct: 87, color: "#D97706" },
      { label: "حل المشكلات", pct: 92, color: "#D97706" },
    ],
  },
  experience: {
    sectionLabel: "المسيرة",
    heading: "الخبرة والتعليم",
    timeline: [
      {
        year: "2024 – حتى الآن",
        role: "متخصص Power BI",
        org: "مستقل / عمل حر",
        type: "work",
        desc: "تصميم وتسليم لوحات بيانات Power BI تفاعلية وتقارير للعملاء. متخصص في تحسين DAX ونمذجة البيانات والتقارير التنفيذية.",
        tags: ["Power BI", "DAX", "نمذجة البيانات", "التقارير"],
      },
      {
        year: "2024",
        role: "البرمجة التنافسية",
        org: "ICPC والمنصات الإلكترونية",
        type: "achievement",
        desc: "مشارك نشط في مسابقات البرمجة التنافسية بما فيها مسابقات ICPC. حل مسائل خوارزمية على Codeforces وLeetCode مع التركيز على هياكل البيانات وخوارزميات الرسم البياني.",
        tags: ["C++", "الخوارزميات", "هياكل البيانات", "ICPC"],
      },
      {
        year: "2020 – 2024",
        role: "بكالوريوس علوم الحاسب",
        org: "جامعة MTI للتكنولوجيا والمعلومات الحديثة",
        type: "education",
        desc: "درست علوم الحاسب مع التركيز على تحليل البيانات والخوارزميات وهندسة البرمجيات. طوّرت أسساً قوية في علوم الحاسب النظرية والتحليل العملي للبيانات.",
        tags: ["علوم الحاسب", "تحليل البيانات", "الخوارزميات"],
      },
    ],
  },
  projects: {
    sectionLabel: "الأعمال",
    heading: "المشاريع المميزة",
    featuredLabel: "مميز",
    featuredTitle: "البيانات والخوارزميات",
    featuredDesc:
      "حيث تلتقي لوحات Power BI بالبرمجة التنافسية — تحويل البيانات إلى قرارات والمشكلات إلى حلول.",
    items: [
      {
        title: "لوحة أداء المبيعات",
        category: "Power BI",
        desc: "لوحة بيانات Power BI تفاعلية لتتبع مؤشرات الأداء الرئيسية واتجاهات المبيعات والأداء الإقليمي لشركة تجزئة. تتضمن تقارير تفصيلية وقياسات DAX مخصصة وتحديث تلقائي للبيانات.",
        tags: ["Power BI", "DAX", "SQL Server", "نمذجة البيانات"],
      },
      {
        title: "تقرير تحليلات الموارد البشرية",
        category: "Power BI",
        desc: "حل شامل لتحليلات الموارد البشرية يُصوّر معدلات دوران الموظفين واتجاهات الأعداد ومقاييس الأداء وإحصاءات التنوع. قدّم رؤى قابلة للتنفيذ لدعم القرارات التنفيذية.",
        tags: ["Power BI", "Power Query", "Excel", "DAX"],
      },
      {
        title: "محفظة البرمجة التنافسية",
        category: "الخوارزميات",
        desc: "مجموعة من الحلول الخوارزمية تشمل هياكل البيانات والبرمجة الديناميكية ونظرية الرسم البياني ونظرية الأعداد. حل أكثر من 500 مسألة على Codeforces وLeetCode بتعقيد زمني محسّن.",
        tags: ["C++", "الخوارزميات", "هياكل البيانات", "نظرية الرسم البياني"],
      },
      {
        title: "متتبع مؤشرات الأداء المالية",
        category: "Power BI",
        desc: "لوحة مالية في الوقت الفعلي تدمج مصادر بيانات متعددة لتتبع الإيرادات والمصروفات وهوامش الربح وتباين الميزانية. تتضمن نماذج تنبؤية وتحليل الاتجاهات.",
        tags: ["Power BI", "DAX", "Azure", "النمذجة المالية"],
      },
    ],
  },
  contact: {
    sectionLabel: "لنتواصل",
    heading: "هل لديك مشروع\nفي ذهنك؟",
    subtext:
      "سواء كنت تحتاج إلى لوحة بيانات Power BI أو تحليل بيانات أو تريد مناقشة تعاون، يسعدني سماعك. دعنا نحوّل بياناتك إلى رؤى قيّمة.",
    linkedinLabel: "LinkedIn",
    emailLabel: "البريد الإلكتروني",
    formName: "اسمك",
    formNamePlaceholder: "محمد أحمد",
    formEmail: "البريد الإلكتروني",
    formEmailPlaceholder: "example@company.com",
    formMessage: "الرسالة",
    formMessagePlaceholder: "أخبرني عن مشروعك أو تحدي البيانات الذي تواجهه...",
    formSubmit: "إرسال الرسالة",
    sentTitle: "تم إرسال الرسالة!",
    sentDesc: "يجب أن يكون تطبيق البريد الإلكتروني قد فُتح. أتطلع للتواصل معك!",
  },
  footer: {
    copy: `© ${new Date().getFullYear()} أحمد البنان — متخصص Power BI & مبرمج تنافسي`,
  },
};

export const CONTENT: Record<Lang, SiteContent> = { en: EN, ar: AR };

// ─── Context ──────────────────────────────────────────────────────────────────
interface LanguageContextType {
  lang: Lang;
  toggleLang: () => void;
  t: SiteContent;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType>({
  lang: "ar",
  toggleLang: () => {},
  t: AR,
  isRTL: true,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return (localStorage.getItem("portfolio-lang") as Lang) || "ar";
    } catch {
      return "ar";
    }
  });

  const toggleLang = () => {
    setLang((prev) => (prev === "ar" ? "en" : "ar"));
  };

  useEffect(() => {
    try {
      localStorage.setItem("portfolio-lang", lang);
    } catch {}
    const isRTL = lang === "ar";
    document.documentElement.setAttribute("dir", isRTL ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [lang]);

  return (
    <LanguageContext.Provider
      value={{ lang, toggleLang, t: CONTENT[lang], isRTL: lang === "ar" }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}
