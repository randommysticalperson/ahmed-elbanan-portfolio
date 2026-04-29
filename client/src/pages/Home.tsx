/* ============================================================
   HOME PAGE — Ahmed Elbanan Portfolio
   Meridian Design: Warm Mediterranean Modernism
   Sections: Nav, Hero, About, Skills, Experience, Projects, Contact, Footer
   ============================================================ */

import { useState, useEffect, useRef } from "react";
import { BarChart2, Code2, Database, Award, Linkedin, Mail, Github, ChevronDown, Menu, X, ExternalLink } from "lucide-react";

// ─── Image URLs ────────────────────────────────────────────────────────────────
const HERO_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/LxHhisc3Wh96rubx4VPvYn/hero-bg-ngkur7NeXL836ioptpY4V2.webp";
const ABOUT_VISUAL = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/LxHhisc3Wh96rubx4VPvYn/about-visual-SSu9EU2CHJcsiujfognRHd.webp";
const COMP_PROG_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/LxHhisc3Wh96rubx4VPvYn/competitive-prog-mfAnJaCnrRca9PacruqrCS.webp";
const PROFILE_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663332318761/LxHhisc3Wh96rubx4VPvYn/profile-placeholder-BUVRjW9JA5ZRbUhpUAYLai.webp";

// ─── Intersection Observer Hook ───────────────────────────────────────────────
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

// ─── Skill Ring Component ─────────────────────────────────────────────────────
function SkillRing({ label, pct, color = "#0D9488" }: { label: string; pct: number; color?: string }) {
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);
  const { ref, inView } = useInView(0.2);

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="flex flex-col items-center gap-2">
      <div className="relative w-20 h-20">
        <svg viewBox="0 0 88 88" className="w-full h-full -rotate-90">
          <circle cx="44" cy="44" r={r} fill="none" stroke="rgba(13,148,136,0.15)" strokeWidth="7" />
          <circle
            cx="44" cy="44" r={r} fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={inView ? offset : circ}
            style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.4,0,0.2,1)" }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-mono text-xs font-semibold" style={{ color }}>
          {pct}%
        </span>
      </div>
      <span className="text-xs font-medium text-center leading-tight" style={{ fontFamily: "var(--font-body)", color: "inherit" }}>
        {label}
      </span>
    </div>
  );
}

// ─── Nav ──────────────────────────────────────────────────────────────────────
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = ["About", "Skills", "Experience", "Projects", "Contact"];

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(250,250,247,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,0.08)" : "none",
      }}
    >
      <div className="container flex items-center justify-between h-16">
        <a
          href="#hero"
          className="font-display font-bold text-xl"
          style={{ color: scrolled ? "var(--color-charcoal)" : "#1C1917", letterSpacing: "-0.02em" }}
        >
          AE<span style={{ color: "var(--color-teal)" }}>.</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <li key={l}>
              <a
                href={`#${l.toLowerCase()}`}
                className="nav-link"
                style={{ color: scrolled ? "#44403c" : "#1C1917" }}
              >
                {l}
              </a>
            </li>
          ))}
          <li>
            <a
              href="mailto:ahmed.elbanan@example.com"
              className="px-4 py-2 rounded text-sm font-semibold transition-all duration-200"
              style={{
                background: "var(--color-teal)",
                color: "white",
                fontFamily: "var(--font-body)",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-teal-dark)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--color-teal)")}
            >
              Hire Me
            </a>
          </li>
        </ul>

        {/* Mobile burger */}
        <button
          className="md:hidden p-2 rounded"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          style={{ color: "#1C1917" }}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="md:hidden border-t"
          style={{ background: "rgba(250,250,247,0.98)", borderColor: "var(--color-border)" }}
        >
          <ul className="container py-4 flex flex-col gap-4">
            {links.map((l) => (
              <li key={l}>
                <a
                  href={`#${l.toLowerCase()}`}
                  className="block py-2 font-medium"
                  style={{ color: "#44403c", fontFamily: "var(--font-body)" }}
                  onClick={() => setMenuOpen(false)}
                >
                  {l}
                </a>
              </li>
            ))}
            <li>
              <a
                href="mailto:ahmed.elbanan@example.com"
                className="inline-block px-4 py-2 rounded text-sm font-semibold"
                style={{ background: "var(--color-teal)", color: "white", fontFamily: "var(--font-body)" }}
                onClick={() => setMenuOpen(false)}
              >
                Hire Me
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: "var(--color-warm-white)" }}
    >
      {/* Left content */}
      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center pt-20 pb-16">
        <div className="animate-fade-up">
          <p className="section-label mb-4">Power BI Specialist & Competitive Programmer</p>
          <h1
            className="font-display font-bold leading-none mb-6"
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              color: "var(--color-charcoal)",
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
            }}
          >
            Ahmed
            <br />
            <span style={{ color: "var(--color-teal)" }}>Elbanan</span>
          </h1>
          <p
            className="text-lg leading-relaxed mb-8 max-w-md"
            style={{ color: "#78716c", fontFamily: "var(--font-body)", fontWeight: 300 }}
          >
            Transforming raw data into strategic insights. Solving algorithmic challenges with precision.
            MTI University graduate passionate about data intelligence and competitive programming.
          </p>
          <div className="flex flex-wrap gap-4 mb-10">
            <a
              href="#skills"
              className="px-6 py-3 rounded font-semibold text-sm transition-all duration-200"
              style={{ background: "var(--color-teal)", color: "white", fontFamily: "var(--font-body)" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-teal-dark)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "var(--color-teal)")}
            >
              View My Skills
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded font-semibold text-sm border-2 transition-all duration-200"
              style={{
                borderColor: "var(--color-charcoal)",
                color: "var(--color-charcoal)",
                fontFamily: "var(--font-body)",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "var(--color-charcoal)";
                e.currentTarget.style.color = "white";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = "var(--color-charcoal)";
              }}
            >
              Get In Touch
            </a>
          </div>
          {/* Social links */}
          <div className="flex gap-4">
            <a
              href="https://www.linkedin.com/in/ahmed-mohsen-elbanan"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium transition-colors duration-200"
              style={{ color: "#78716c", fontFamily: "var(--font-body)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-teal)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#78716c")}
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <a
              href="https://github.com/randommysticalperson"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 text-sm font-medium transition-colors duration-200"
              style={{ color: "#78716c", fontFamily: "var(--font-body)" }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-teal)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#78716c")}
            >
              <Github size={16} />
              GitHub
            </a>
          </div>
        </div>

        {/* Right decorative image */}
        <div className="hidden md:flex justify-end animate-fade-up delay-300">
          <div className="relative w-full max-w-sm">
            <img
              src={HERO_BG}
              alt="Data visualization art"
              className="w-full h-auto rounded-2xl"
              style={{ boxShadow: "0 24px 64px rgba(13,148,136,0.12)" }}
            />
            {/* Floating stat cards */}
            <div
              className="absolute -left-8 top-1/4 rounded-xl px-4 py-3 shadow-lg"
              style={{ background: "white", border: "1px solid rgba(13,148,136,0.15)" }}
            >
              <p className="font-mono text-xs" style={{ color: "var(--color-teal)" }}>Power BI</p>
              <p className="font-display font-bold text-2xl" style={{ color: "var(--color-charcoal)" }}>Expert</p>
            </div>
            <div
              className="absolute -right-4 bottom-1/4 rounded-xl px-4 py-3 shadow-lg"
              style={{ background: "var(--color-charcoal)" }}
            >
              <p className="font-mono text-xs" style={{ color: "var(--color-amber)" }}>Competitive</p>
              <p className="font-display font-bold text-xl" style={{ color: "white" }}>Coder</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
        style={{ color: "#78716c" }}
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <ChevronDown size={16} className="animate-bounce" />
      </a>
    </section>
  );
}

// ─── About ────────────────────────────────────────────────────────────────────
function About() {
  const { ref, inView } = useInView();

  const stats = [
    { value: "MTI", label: "University" },
    { value: "Power BI", label: "Specialist" },
    { value: "CP", label: "Competitive Prog." },
    { value: "Cairo", label: "Egypt" },
  ];

  return (
    <section
      id="about"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 grain-overlay"
      style={{ background: "var(--color-charcoal)", color: "white" }}
    >
      <div className="container relative z-10 grid md:grid-cols-2 gap-16 items-center">
        {/* Left: image */}
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
          <div className="relative">
            <img
              src={ABOUT_VISUAL}
              alt="Power BI dashboard visualization"
              className="w-full rounded-2xl"
              style={{ boxShadow: "0 32px 80px rgba(0,0,0,0.4)" }}
            />
            <div
              className="absolute -bottom-5 -right-5 rounded-xl p-5"
              style={{ background: "var(--color-teal)" }}
            >
              <BarChart2 size={32} color="white" />
            </div>
          </div>
        </div>

        {/* Right: text */}
        <div className={`transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
          <p className="section-label mb-4" style={{ color: "var(--color-amber)" }}>About Me</p>
          <h2
            className="font-display font-bold mb-6 teal-underline"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", lineHeight: 1.1, color: "white" }}
          >
            Data-driven.<br />Algorithm-sharp.
          </h2>
          <p className="leading-relaxed mb-4" style={{ color: "rgba(250,250,247,0.75)", fontWeight: 300, fontSize: "1.05rem" }}>
            I'm Ahmed Elbanan, a Power BI Specialist and Competitive Programmer from the Modern University
            for Technology & Information (MTI) in Cairo, Egypt. I bridge the gap between raw data and
            meaningful business decisions through elegant visualizations and analytical thinking.
          </p>
          <p className="leading-relaxed mb-8" style={{ color: "rgba(250,250,247,0.75)", fontWeight: 300, fontSize: "1.05rem" }}>
            My passion for competitive programming has sharpened my problem-solving skills, enabling me
            to approach data challenges with algorithmic precision. Whether it's designing interactive
            Power BI dashboards or optimizing complex algorithms, I bring both creativity and rigor to
            every project.
          </p>

          {/* Stats row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-lg p-4 text-center"
                style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}
              >
                <p className="font-display font-bold text-lg" style={{ color: "var(--color-teal)" }}>{s.value}</p>
                <p className="text-xs mt-1" style={{ color: "rgba(250,250,247,0.5)", fontFamily: "var(--font-mono)" }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Skills ───────────────────────────────────────────────────────────────────
function Skills() {
  const { ref, inView } = useInView();

  const powerBiSkills = [
    { label: "Power BI Desktop", pct: 92 },
    { label: "DAX Formulas", pct: 88 },
    { label: "Power Query (M)", pct: 85 },
    { label: "Data Modeling", pct: 87 },
    { label: "Report Design", pct: 90 },
    { label: "Power BI Service", pct: 82 },
  ];

  const programmingSkills = [
    { label: "C++", pct: 88, color: "#D97706" },
    { label: "Python", pct: 82, color: "#D97706" },
    { label: "SQL", pct: 85, color: "#D97706" },
    { label: "Data Structures", pct: 90, color: "#D97706" },
    { label: "Algorithms", pct: 87, color: "#D97706" },
    { label: "Problem Solving", pct: 92, color: "#D97706" },
  ];

  const tools = [
    "Power BI", "DAX", "Power Query", "Excel", "SQL Server",
    "Python", "C++", "Git", "Azure", "Tableau",
    "Pandas", "NumPy", "Matplotlib", "VS Code", "Jupyter"
  ];

  return (
    <section
      id="skills"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24"
      style={{ background: "var(--color-warm-white)" }}
    >
      <div className="container">
        <div className="mb-16">
          <p className="section-label mb-3">Expertise</p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--color-charcoal)", lineHeight: 1.1 }}
          >
            Skills & Tools
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Power BI Skills */}
          <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(13,148,136,0.1)" }}>
                <BarChart2 size={20} style={{ color: "var(--color-teal)" }} />
              </div>
              <h3 className="font-display font-semibold text-xl" style={{ color: "var(--color-charcoal)" }}>
                Power BI & Data Analytics
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {powerBiSkills.map((s) => (
                <SkillRing key={s.label} label={s.label} pct={s.pct} color="#0D9488" />
              ))}
            </div>
          </div>

          {/* Programming Skills */}
          <div className={`transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ background: "rgba(217,119,6,0.1)" }}>
                <Code2 size={20} style={{ color: "var(--color-amber)" }} />
              </div>
              <h3 className="font-display font-semibold text-xl" style={{ color: "var(--color-charcoal)" }}>
                Competitive Programming
              </h3>
            </div>
            <div className="grid grid-cols-3 gap-6">
              {programmingSkills.map((s) => (
                <SkillRing key={s.label} label={s.label} pct={s.pct} color={s.color} />
              ))}
            </div>
          </div>
        </div>

        {/* Tools cloud */}
        <div className={`mt-16 transition-all duration-700 delay-300 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
          <p className="section-label mb-6">Tools & Technologies</p>
          <div className="flex flex-wrap gap-3">
            {tools.map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-default"
                style={{
                  background: "white",
                  color: "#44403c",
                  border: "1px solid rgba(0,0,0,0.1)",
                  fontFamily: "var(--font-body)",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-teal)";
                  e.currentTarget.style.color = "white";
                  e.currentTarget.style.borderColor = "var(--color-teal)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "white";
                  e.currentTarget.style.color = "#44403c";
                  e.currentTarget.style.borderColor = "rgba(0,0,0,0.1)";
                }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Experience ───────────────────────────────────────────────────────────────
function Experience() {
  const { ref, inView } = useInView();

  const timeline = [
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
  ];

  return (
    <section
      id="experience"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 grain-overlay"
      style={{ background: "var(--color-charcoal)", color: "white" }}
    >
      <div className="container relative z-10">
        <div className="mb-16">
          <p className="section-label mb-3" style={{ color: "var(--color-amber)" }}>Journey</p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "white", lineHeight: 1.1 }}
          >
            Experience & Education
          </h2>
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div
            className="absolute left-6 top-0 bottom-0 w-px hidden md:block"
            style={{ background: "rgba(13,148,136,0.3)" }}
          />

          <div className="flex flex-col gap-10">
            {timeline.map((item, i) => (
              <div
                key={i}
                className={`md:pl-20 relative transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-3.5 top-5 w-5 h-5 rounded-full border-2 hidden md:flex items-center justify-center"
                  style={{
                    background: item.type === "education" ? "var(--color-amber)" : "var(--color-teal)",
                    borderColor: "var(--color-charcoal)",
                    boxShadow: `0 0 0 4px ${item.type === "education" ? "rgba(217,119,6,0.2)" : "rgba(13,148,136,0.2)"}`,
                  }}
                />

                <div
                  className="rounded-2xl p-6 md:p-8"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.07)",
                  }}
                >
                  <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="font-display font-semibold text-xl" style={{ color: "white" }}>
                        {item.role}
                      </h3>
                      <p className="text-sm mt-1" style={{ color: item.type === "education" ? "var(--color-amber)" : "var(--color-teal)", fontFamily: "var(--font-body)" }}>
                        {item.org}
                      </p>
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        color: "rgba(250,250,247,0.6)",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {item.year}
                    </span>
                  </div>
                  <p className="leading-relaxed mb-4" style={{ color: "rgba(250,250,247,0.65)", fontWeight: 300 }}>
                    {item.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-1 rounded text-xs font-mono"
                        style={{
                          background: "rgba(13,148,136,0.12)",
                          color: "var(--color-teal-light)",
                          border: "1px solid rgba(13,148,136,0.2)",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Projects ─────────────────────────────────────────────────────────────────
function Projects() {
  const { ref, inView } = useInView();

  const projects = [
    {
      title: "Sales Performance Dashboard",
      category: "Power BI",
      desc: "An interactive Power BI dashboard tracking KPIs, sales trends, and regional performance for a retail business. Features drill-through reports, custom DAX measures, and automated data refresh.",
      tags: ["Power BI", "DAX", "SQL Server", "Data Modeling"],
      icon: <BarChart2 size={24} />,
      color: "var(--color-teal)",
      link: "#",
    },
    {
      title: "HR Analytics Report",
      category: "Power BI",
      desc: "Comprehensive HR analytics solution visualizing employee turnover, headcount trends, performance metrics, and diversity statistics. Delivered actionable insights for executive decision-making.",
      tags: ["Power BI", "Power Query", "Excel", "DAX"],
      icon: <Database size={24} />,
      color: "var(--color-teal)",
      link: "#",
    },
    {
      title: "Competitive Programming Portfolio",
      category: "Algorithms",
      desc: "Collection of algorithmic solutions across data structures, dynamic programming, graph theory, and number theory. Solved 500+ problems on Codeforces and LeetCode with optimized time complexity.",
      tags: ["C++", "Algorithms", "Data Structures", "Graph Theory"],
      icon: <Code2 size={24} />,
      color: "var(--color-amber)",
      link: "https://github.com/randommysticalperson",
    },
    {
      title: "Financial KPI Tracker",
      category: "Power BI",
      desc: "Real-time financial dashboard integrating multiple data sources to track revenue, expenses, profit margins, and budget variance. Includes forecasting models and trend analysis.",
      tags: ["Power BI", "DAX", "Azure", "Financial Modeling"],
      icon: <Award size={24} />,
      color: "var(--color-teal)",
      link: "#",
    },
  ];

  return (
    <section
      id="projects"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24"
      style={{ background: "var(--color-warm-white)" }}
    >
      <div className="container">
        <div className="mb-16">
          <p className="section-label mb-3">Portfolio</p>
          <h2
            className="font-display font-bold"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "var(--color-charcoal)", lineHeight: 1.1 }}
          >
            Featured Projects
          </h2>
        </div>

        {/* Featured image banner */}
        <div
          className={`relative rounded-2xl overflow-hidden mb-12 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ height: "280px" }}
        >
          <img
            src={COMP_PROG_BG}
            alt="Competitive programming visualization"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0 flex items-center px-10"
            style={{ background: "linear-gradient(to right, rgba(28,25,23,0.9) 40%, rgba(28,25,23,0.3))" }}
          >
            <div>
              <p className="font-mono text-xs mb-2" style={{ color: "var(--color-amber)" }}>FEATURED</p>
              <h3 className="font-display font-bold text-3xl text-white mb-2">Data & Algorithms</h3>
              <p className="text-sm max-w-md" style={{ color: "rgba(250,250,247,0.7)" }}>
                Where Power BI dashboards meet competitive programming — turning data into decisions and problems into solutions.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <div
              key={p.title}
              className={`group rounded-2xl p-6 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
              style={{
                background: "white",
                border: "1px solid rgba(0,0,0,0.07)",
                boxShadow: "0 2px 12px rgba(0,0,0,0.04)",
                transitionDelay: `${i * 100}ms`,
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = "0 8px 32px rgba(13,148,136,0.12)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.04)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: `${p.color}18`, color: p.color }}
                >
                  {p.icon}
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className="text-xs px-2 py-1 rounded-full font-mono"
                    style={{ background: `${p.color}12`, color: p.color }}
                  >
                    {p.category}
                  </span>
                  <a
                    href={p.link}
                    target={p.link !== "#" ? "_blank" : undefined}
                    rel="noreferrer"
                    className="opacity-40 group-hover:opacity-100 transition-opacity"
                    style={{ color: "var(--color-charcoal)" }}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
              <h3 className="font-display font-semibold text-lg mb-2" style={{ color: "var(--color-charcoal)" }}>
                {p.title}
              </h3>
              <p className="text-sm leading-relaxed mb-4" style={{ color: "#78716c", fontWeight: 300 }}>
                {p.desc}
              </p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 rounded font-mono"
                    style={{ background: "rgba(0,0,0,0.04)", color: "#78716c" }}
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Contact ──────────────────────────────────────────────────────────────────
function Contact() {
  const { ref, inView } = useInView();
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.name}`);
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`);
    window.open(`mailto:ahmed.elbanan@example.com?subject=${subject}&body=${body}`);
    setSent(true);
  };

  const inputStyle = {
    width: "100%",
    padding: "0.75rem 1rem",
    borderRadius: "0.5rem",
    border: "1px solid rgba(0,0,0,0.12)",
    background: "white",
    color: "var(--color-charcoal)",
    fontFamily: "var(--font-body)",
    fontSize: "0.95rem",
    outline: "none",
    transition: "border-color 0.2s",
  };

  return (
    <section
      id="contact"
      ref={ref as React.RefObject<HTMLElement>}
      className="py-24 grain-overlay"
      style={{ background: "var(--color-charcoal)", color: "white" }}
    >
      <div className="container relative z-10 grid md:grid-cols-2 gap-16 items-start">
        {/* Left info */}
        <div className={`transition-all duration-700 ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}>
          <p className="section-label mb-4" style={{ color: "var(--color-amber)" }}>Let's Connect</p>
          <h2
            className="font-display font-bold mb-6"
            style={{ fontSize: "clamp(2rem, 4vw, 3rem)", color: "white", lineHeight: 1.1 }}
          >
            Have a project<br />in mind?
          </h2>
          <p className="leading-relaxed mb-10" style={{ color: "rgba(250,250,247,0.65)", fontWeight: 300, fontSize: "1.05rem" }}>
            Whether you need a Power BI dashboard, data analysis, or want to discuss a collaboration,
            I'd love to hear from you. Let's turn your data into insights.
          </p>

          <div className="flex flex-col gap-6">
            <a
              href="https://www.linkedin.com/in/ahmed-mohsen-elbanan"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors"
                style={{ background: "rgba(13,148,136,0.15)" }}
              >
                <Linkedin size={20} style={{ color: "var(--color-teal)" }} />
              </div>
              <div>
                <p className="text-xs font-mono mb-0.5" style={{ color: "rgba(250,250,247,0.4)" }}>LinkedIn</p>
                <p className="text-sm font-medium group-hover:text-teal transition-colors" style={{ color: "rgba(250,250,247,0.85)" }}>
                  ahmed-mohsen-elbanan
                </p>
              </div>
            </a>
            <a
              href="mailto:ahmed.elbanan@example.com"
              className="flex items-center gap-4 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(217,119,6,0.15)" }}
              >
                <Mail size={20} style={{ color: "var(--color-amber)" }} />
              </div>
              <div>
                <p className="text-xs font-mono mb-0.5" style={{ color: "rgba(250,250,247,0.4)" }}>Email</p>
                <p className="text-sm font-medium" style={{ color: "rgba(250,250,247,0.85)" }}>
                  ahmed.elbanan@example.com
                </p>
              </div>
            </a>
            <a
              href="https://github.com/randommysticalperson"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: "rgba(255,255,255,0.06)" }}
              >
                <Github size={20} style={{ color: "rgba(250,250,247,0.7)" }} />
              </div>
              <div>
                <p className="text-xs font-mono mb-0.5" style={{ color: "rgba(250,250,247,0.4)" }}>GitHub</p>
                <p className="text-sm font-medium" style={{ color: "rgba(250,250,247,0.85)" }}>
                  randommysticalperson
                </p>
              </div>
            </a>
          </div>
        </div>

        {/* Right form */}
        <div className={`transition-all duration-700 delay-200 ${inView ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}`}>
          <div
            className="rounded-2xl p-8"
            style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
          >
            {sent ? (
              <div className="text-center py-12">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ background: "rgba(13,148,136,0.15)" }}
                >
                  <Mail size={28} style={{ color: "var(--color-teal)" }} />
                </div>
                <h3 className="font-display font-semibold text-xl text-white mb-2">Message Sent!</h3>
                <p style={{ color: "rgba(250,250,247,0.6)" }}>Your email client should have opened. Looking forward to connecting!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label className="block text-xs font-mono mb-2" style={{ color: "rgba(250,250,247,0.5)" }}>
                    YOUR NAME
                  </label>
                  <input
                    name="name"
                    type="text"
                    placeholder="John Smith"
                    required
                    value={form.name}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--color-teal)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(0,0,0,0.12)")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono mb-2" style={{ color: "rgba(250,250,247,0.5)" }}>
                    EMAIL ADDRESS
                  </label>
                  <input
                    name="email"
                    type="email"
                    placeholder="john@company.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                    style={inputStyle}
                    onFocus={(e) => (e.target.style.borderColor = "var(--color-teal)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(0,0,0,0.12)")}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono mb-2" style={{ color: "rgba(250,250,247,0.5)" }}>
                    MESSAGE
                  </label>
                  <textarea
                    name="message"
                    rows={5}
                    placeholder="Tell me about your project or data challenge..."
                    required
                    value={form.message}
                    onChange={handleChange}
                    style={{ ...inputStyle, resize: "vertical" }}
                    onFocus={(e) => (e.target.style.borderColor = "var(--color-teal)")}
                    onBlur={(e) => (e.target.style.borderColor = "rgba(0,0,0,0.12)")}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-3 rounded font-semibold text-sm transition-all duration-200"
                  style={{
                    background: "var(--color-teal)",
                    color: "white",
                    fontFamily: "var(--font-body)",
                    border: "none",
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.background = "var(--color-teal-dark)")}
                  onMouseLeave={(e) => (e.currentTarget.style.background = "var(--color-teal)")}
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ───────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer
      className="py-8 border-t"
      style={{ background: "var(--color-warm-white)", borderColor: "rgba(0,0,0,0.07)" }}
    >
      <div className="container flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="font-display font-bold text-lg" style={{ color: "var(--color-charcoal)" }}>
          AE<span style={{ color: "var(--color-teal)" }}>.</span>
        </span>
        <span className="text-sm" style={{ color: "#a8a29e", fontFamily: "var(--font-body)" }}>
          © {new Date().getFullYear()} Ahmed Elbanan — Power BI Specialist & Competitive Programmer
        </span>
        <div className="flex gap-4">
          <a
            href="https://www.linkedin.com/in/ahmed-mohsen-elbanan"
            target="_blank"
            rel="noreferrer"
            className="transition-colors"
            style={{ color: "#a8a29e" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-teal)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#a8a29e")}
          >
            <Linkedin size={18} />
          </a>
          <a
            href="https://github.com/randommysticalperson"
            target="_blank"
            rel="noreferrer"
            className="transition-colors"
            style={{ color: "#a8a29e" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-charcoal)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#a8a29e")}
          >
            <Github size={18} />
          </a>
          <a
            href="mailto:ahmed.elbanan@example.com"
            className="transition-colors"
            style={{ color: "#a8a29e" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-amber)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#a8a29e")}
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <div className="min-h-screen" style={{ fontFamily: "var(--font-body)" }}>
      <Nav />
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}
