import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import BugFollower from "@/components/BugFollower";
import {
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Clock,
  Code2,
  FolderOpen,
  Home,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  User,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── DATA ─────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "About", href: "#about", icon: User },
  { label: "Skills", href: "#skills", icon: Code2 },
  { label: "Tools", href: "#tools", icon: Wrench },
  { label: "Projects", href: "#projects", icon: FolderOpen },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Contact", href: "#contact", icon: Mail },
];

const STRENGTHS = [
  "Strong analytical and debugging skills",
  "Expertise in functional and API testing",
  "Experience in automation using Selenium WebDriver",
  "Ability to work in Agile development environments",
  "Focus on delivering high-quality and defect-free software",
];

const TESTING_TYPES = [
  "Manual Testing",
  "Functional Testing",
  "Regression Testing",
  "Smoke Testing",
  "Sanity Testing",
  "Black Box Testing",
  "Performance Testing",
  "API Testing",
  "Mobile Application Testing",
  "Web Application Testing",
];

const TESTING_PROCESSES = [
  "Software Development Life Cycle (SDLC)",
  "Software Testing Life Cycle (STLC)",
  "Defect Life Cycle",
  "Test Case Design",
  "Test Planning",
  "Test Execution",
  "Defect Reporting & Tracking",
];

const TOOL_CATEGORIES = [
  {
    title: "Automation & Testing Tools",
    items: ["Selenium WebDriver", "TestNG", "Postman", "JIRA", "Zephyr"],
  },
  {
    title: "Development & IDE Tools",
    items: ["Eclipse", "IntelliJ IDEA", "Maven"],
  },
  {
    title: "Programming & Database",
    items: ["Java (Core)", "SQL", "MySQL Workbench"],
  },
  {
    title: "Frameworks & Methodologies",
    items: [
      "Page Object Model (POM) with Page Factory",
      "Agile-Scrum Methodology",
    ],
  },
];

const PROJECTS = [
  {
    id: 1,
    title: "Muthoot File Management System",
    type: "Manual Testing | API Testing | Document Validation",
    description:
      "Tested a document management platform used for handling financial documentation processes.",
    responsibilities: [
      "Validated API request and response structures including NodeData JSON.",
      "Verified document path formats and naming conventions for UCIC and Gold Loan workflows.",
      "Tested branch codes, office codes, and process codes for correct document routing.",
      "Performed positive and negative testing scenarios.",
      "Collaborated with developers for defect identification and resolution.",
    ],
  },
  {
    id: 2,
    title: "KSFE KYC Workflow System",
    type: "API Testing | Manual Testing",
    description:
      "Tested KYC onboarding and verification workflows for financial services.",
    responsibilities: [
      "Performed API testing using Postman for KYC initiation and approval workflows.",
      "Verified authentication mechanisms and response payloads.",
      "Tested NRI/NRK KYC and Re-KYC workflows including approval and discrepancy handling.",
      "Validated dashboard functions, filters, and role-based user actions.",
    ],
  },
  {
    id: 3,
    title: "Ospyn Docs (Document Management System)",
    type: "Manual Testing | Functional Testing",
    description:
      "Tested a distributed document management and digital file system platform.",
    responsibilities: [
      "Tested document upload, search, workflow management, and version control.",
      "Conducted functional, regression, and smoke testing.",
      "Validated role-based access control and audit trails.",
      "Logged and tracked defects using JIRA.",
    ],
  },
  {
    id: 4,
    title: "Neon-dX Telecom Platform",
    type: "Manual Testing | Data Validation",
    description:
      "Tested telecom analytics platform used for customer engagement and data processing.",
    responsibilities: [
      "Validated message targeting logic.",
      "Tested ingestion and processing of Call Detail Records (CDR).",
      "Verified analytics accuracy and system scalability.",
    ],
  },
  {
    id: 5,
    title: "Automated Grocery Management System",
    type: "Automation Testing",
    description:
      "Developed automation framework for grocery management application workflows.",
    responsibilities: [
      "Designed automation test scripts for application workflows.",
      "Implemented Selenium WebDriver framework using POM architecture.",
      "Automated functional test scenarios.",
    ],
    tools: "Selenium WebDriver, TestNG, Java",
  },
];

const EXPERIENCES = [
  {
    id: 1,
    role: "Software Engineer – QA",
    company: "OSPYN Technologies",
    location: "Trivandrum",
    period: "July 2025 – Present",
    current: true,
    responsibilities: [
      "Performed API testing using Postman.",
      "Conducted manual testing of document workflows.",
      "Executed functional, regression, and smoke testing.",
      "Logged and tracked defects using JIRA.",
      "Prepared test cases, execution reports, and defect logs.",
    ],
  },
  {
    id: 2,
    role: "Software Tester Intern",
    company: "Flytxt Mobile Solutions",
    location: "Trivandrum",
    period: "Nov 2024 – May 2025",
    current: false,
    responsibilities: [
      "Led functional, GUI, regression, and migration testing.",
      "Performed infrastructure and DevOps testing.",
      "Integrated Bamboo CI/CD pipelines.",
      "Validated distributed systems including Kafka, Redis, and Hadoop.",
      "Conducted performance and scalability testing.",
    ],
  },
  {
    id: 3,
    role: "Software Tester Trainee",
    company: "Obsqura Zone",
    location: "",
    period: "Sep 2023 – Oct 2024",
    current: false,
    responsibilities: [
      "Designed and executed test cases.",
      "Achieved high regression stability rates.",
      "Automated testing using Selenium WebDriver and TestNG.",
      "Logged and tracked defects using JIRA.",
    ],
  },
];

// ─── HOOKS ────────────────────────────────────────────────────────────────────

function useScrollSpy(sectionIds: string[]) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

function useFadeInUp() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}

// ─── COMPONENTS ───────────────────────────────────────────────────────────────

function SectionWrapper({
  id,
  children,
  className = "",
}: {
  id: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useFadeInUp();
  return (
    <section id={id} className={`py-20 px-4 ${className}`}>
      <div ref={ref} className="fade-in-up max-w-5xl mx-auto">
        {children}
      </div>
    </section>
  );
}

function SectionHeader({
  title,
  subtitle,
}: { title: string; subtitle?: string }) {
  return (
    <div className="mb-12">
      <h2 className="section-heading">
        <span className="section-heading-accent">{title}</span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-slate-mid font-body text-base md:text-lg max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeId = useScrollSpy([
    "hero",
    "about",
    "skills",
    "tools",
    "projects",
    "experience",
    "contact",
  ]);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const scrollTo = (href: string) => {
    setMenuOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-2 group"
          data-ocid="nav.link.1"
        >
          <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center text-white font-display font-bold text-sm">
            S
          </div>
          <span className="font-display font-bold text-slate-deep text-lg tracking-tight">
            Shameer N.S.
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(link.href);
              }}
              data-ocid={`nav.link.${i + 2}`}
              className={`px-3 py-1.5 rounded-lg text-sm font-body font-medium transition-all duration-200 ${
                activeId === link.href.replace("#", "")
                  ? "bg-teal-light text-teal-dark"
                  : "text-slate-mid hover:text-slate-deep hover:bg-secondary"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="md:hidden p-2 rounded-lg hover:bg-secondary transition-colors"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-background/98 backdrop-blur-md border-b border-border">
          <div className="max-w-5xl mx-auto px-4 py-3 flex flex-col gap-1">
            <button
              type="button"
              onClick={() => scrollTo("#hero")}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium text-slate-mid hover:text-slate-deep hover:bg-secondary transition-all"
            >
              <Home className="w-4 h-4" />
              Home
            </button>
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                    activeId === link.href.replace("#", "")
                      ? "bg-teal-light text-teal-dark"
                      : "text-slate-mid hover:text-slate-deep hover:bg-secondary"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────

function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      data-ocid="hero.section"
      className="min-h-screen flex flex-col justify-center px-4 pt-20 pb-16 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full opacity-[0.04]"
          style={{ background: "oklch(var(--teal))" }}
        />
        <div
          className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full opacity-[0.03]"
          style={{ background: "oklch(var(--teal))" }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              "linear-gradient(oklch(var(--slate-deep)) 1px, transparent 1px), linear-gradient(90deg, oklch(var(--slate-deep)) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <div className="max-w-5xl mx-auto w-full relative z-10">
        {/* Status badge */}
        <div className="mb-6 hero-animate" style={{ animationDelay: "0ms" }}>
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-light text-teal-dark text-xs font-body font-semibold tracking-wide uppercase border border-teal/20">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-dark animate-pulse" />
            Available for opportunities
          </span>
        </div>

        {/* Name */}
        <h1
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-slate-deep leading-[0.95] mb-4"
          style={{ letterSpacing: "-0.03em" }}
        >
          Shameer
          <br />
          <span className="text-teal">N.S.</span>
        </h1>

        {/* Title */}
        <p className="font-body text-lg sm:text-xl md:text-2xl font-medium text-slate-mid mb-6 tracking-wide">
          Software Quality Engineer <span className="text-border">|</span>{" "}
          Software Tester
        </p>

        {/* Intro */}
        <p className="font-body text-base md:text-lg text-slate-mid max-w-2xl mb-8 leading-relaxed">
          Detail-oriented Software Quality Engineer with{" "}
          <strong className="text-slate-deep font-semibold">
            1.5 years of experience
          </strong>{" "}
          in manual and automation testing across web and mobile applications.
          Skilled in API testing, functional testing, and regression testing
          with strong knowledge of SDLC, STLC, and defect life cycle.
          Experienced with Selenium WebDriver, TestNG, JIRA, and Postman, and
          comfortable working in{" "}
          <strong className="text-slate-deep font-semibold">
            Agile-Scrum environments
          </strong>{" "}
          to deliver reliable, high-quality software.
        </p>

        {/* Contact chips */}
        <div className="flex flex-wrap gap-3 mb-10">
          <span className="inline-flex items-center gap-1.5 text-sm font-body text-slate-mid">
            <MapPin className="w-4 h-4 text-teal" />
            Trivandrum, Kerala
          </span>
          <a
            href="mailto:shameermuhammed674@gmail.com"
            className="inline-flex items-center gap-1.5 text-sm font-body text-slate-mid hover:text-teal transition-colors"
          >
            <Mail className="w-4 h-4 text-teal" />
            shameermuhammed674@gmail.com
          </a>
          <a
            href="tel:+918593878116"
            className="inline-flex items-center gap-1.5 text-sm font-body text-slate-mid hover:text-teal transition-colors"
          >
            <Phone className="w-4 h-4 text-teal" />
            +91 8593878116
          </a>
          <a
            href="https://linkedin.com/in/shamseer-n-s"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-body text-slate-mid hover:text-teal transition-colors"
          >
            <Linkedin className="w-4 h-4 text-teal" />
            LinkedIn
          </a>
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3">
          <Button
            onClick={() => scrollTo("projects")}
            data-ocid="hero.primary_button"
            className="font-body font-semibold px-6 py-2.5 bg-teal text-white hover:bg-teal-dark transition-all duration-200 hover:shadow-lg hover:shadow-teal/20 hover:-translate-y-0.5"
            style={{ backgroundColor: "oklch(var(--teal))", color: "white" }}
          >
            View My Work
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
          <Button
            variant="outline"
            onClick={() => scrollTo("contact")}
            data-ocid="hero.secondary_button"
            className="font-body font-semibold px-6 py-2.5 border-border hover:border-teal hover:text-teal transition-all duration-200"
          >
            Contact Me
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="text-xs font-body text-slate-soft tracking-widest uppercase">
          Scroll
        </span>
        <div className="w-px h-8 bg-gradient-to-b from-slate-soft to-transparent" />
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────

function About() {
  return (
    <SectionWrapper id="about" className="bg-secondary/30">
      <div data-ocid="about.section">
        <SectionHeader
          title="About Me"
          subtitle="Passionate about ensuring quality, reliability, and performance of software systems."
        />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <p className="font-body text-base md:text-lg text-slate-mid leading-relaxed mb-6">
              I am a Software Quality Engineer passionate about ensuring the{" "}
              <strong className="text-slate-deep font-semibold">
                quality, reliability, and performance
              </strong>{" "}
              of software systems. With hands-on experience in manual testing,
              API validation, automation testing, and distributed system
              validation, I specialize in identifying defects early in the
              development cycle and improving product stability.
            </p>
            <p className="font-body text-base md:text-lg text-slate-mid leading-relaxed">
              I have worked on{" "}
              <strong className="text-slate-deep font-semibold">
                enterprise platforms, telecom systems, document management
                systems, and automation frameworks
              </strong>
              , collaborating closely with developers and product teams to
              deliver stable and scalable software solutions.
            </p>
          </div>

          <div className="space-y-3">
            <p className="font-display font-semibold text-slate-deep text-sm uppercase tracking-widest mb-4">
              Core Strengths
            </p>
            {STRENGTHS.map((strength) => (
              <div
                key={strength}
                className="flex items-start gap-3 p-3 rounded-xl bg-card border border-border hover:border-teal/30 hover:shadow-sm transition-all duration-200"
              >
                <CheckCircle2 className="w-5 h-5 text-teal flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-slate-mid">
                  {strength}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── SKILLS ───────────────────────────────────────────────────────────────────

function Skills() {
  return (
    <SectionWrapper id="skills">
      <div data-ocid="skills.section">
        <SectionHeader
          title="Software Testing Skills"
          subtitle="A broad foundation in testing methodologies, processes, and best practices."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Testing Types */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="font-display font-bold text-lg text-slate-deep mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal" />
              Testing Types
            </h3>
            <div className="flex flex-wrap gap-2">
              {TESTING_TYPES.map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Testing Processes */}
          <div className="bg-card rounded-2xl p-6 border border-border">
            <h3 className="font-display font-bold text-lg text-slate-deep mb-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-teal" />
              Testing Processes
            </h3>
            <div className="flex flex-wrap gap-2">
              {TESTING_PROCESSES.map((process) => (
                <span key={process} className="skill-pill">
                  {process}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── TOOLS ────────────────────────────────────────────────────────────────────

function Tools() {
  return (
    <SectionWrapper id="tools" className="bg-secondary/30">
      <div data-ocid="tools.section">
        <SectionHeader
          title="Tools & Technologies"
          subtitle="The technical toolkit I use to deliver reliable, tested software."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {TOOL_CATEGORIES.map((cat, i) => (
            <div
              key={cat.title}
              className="bg-card rounded-2xl p-6 border border-border hover:border-teal/30 hover:shadow-md transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <h3 className="font-display font-bold text-base text-slate-deep mb-4 pb-3 border-b border-border">
                {cat.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <Badge
                    key={item}
                    variant="secondary"
                    className="font-body text-xs px-2.5 py-1 bg-secondary text-slate-mid border-0 hover:bg-teal-light hover:text-teal-dark transition-colors duration-200 cursor-default"
                  >
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── PROJECT CARD ─────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  ocid,
}: {
  project: (typeof PROJECTS)[0];
  ocid: string;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className="project-card" data-ocid={ocid}>
      <div className="mb-3">
        <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-lg text-slate-deep">
            {project.title}
          </h3>
          {project.tools && (
            <Badge
              variant="outline"
              className="text-xs font-body border-teal/30 text-teal-dark bg-teal-light/50 whitespace-nowrap"
            >
              {project.tools}
            </Badge>
          )}
        </div>
        <p className="text-xs font-body font-semibold text-teal uppercase tracking-wider mb-3">
          {project.type}
        </p>
        <p className="font-body text-sm text-slate-mid leading-relaxed">
          {project.description}
        </p>
      </div>

      <button
        type="button"
        onClick={() => setExpanded(!expanded)}
        className="flex items-center gap-1.5 text-xs font-body font-semibold text-teal hover:text-teal-dark transition-colors mt-3"
      >
        <ChevronRight
          className={`w-3.5 h-3.5 transition-transform duration-200 ${expanded ? "rotate-90" : ""}`}
        />
        {expanded ? "Hide details" : "View responsibilities"}
      </button>

      {expanded && (
        <ul className="mt-4 space-y-2 border-t border-border pt-4">
          {project.responsibilities.map((r) => (
            <li key={r} className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0 mt-2" />
              <span className="font-body text-sm text-slate-mid">{r}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

// ─── PROJECTS ─────────────────────────────────────────────────────────────────

function Projects() {
  return (
    <SectionWrapper id="projects">
      <div data-ocid="projects.section">
        <SectionHeader
          title="Projects & Case Studies"
          subtitle="Real-world testing challenges solved across enterprise, financial, and telecom platforms."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROJECTS.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              ocid={`projects.item.${project.id}`}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── EXPERIENCE ───────────────────────────────────────────────────────────────

function Experience() {
  return (
    <SectionWrapper id="experience" className="bg-secondary/30">
      <div data-ocid="experience.section">
        <SectionHeader
          title="Work Experience"
          subtitle="A journey through quality engineering roles, building expertise across domains."
        />
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-border hidden sm:block" />

          <div className="space-y-8">
            {EXPERIENCES.map((exp, i) => (
              <div
                key={exp.id}
                data-ocid={`experience.item.${exp.id}`}
                className="relative sm:pl-16"
              >
                {/* Timeline dot */}
                <div
                  className={`absolute left-2.5 top-1 w-5 h-5 rounded-full border-2 hidden sm:flex items-center justify-center ${
                    exp.current
                      ? "border-teal bg-teal-light"
                      : "border-border bg-background"
                  }`}
                  style={{ transform: "translateX(-50%)" }}
                >
                  {exp.current && (
                    <span className="w-2 h-2 rounded-full bg-teal" />
                  )}
                </div>

                <div className="bg-card rounded-2xl p-6 border border-border hover:border-teal/30 hover:shadow-md transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-1">
                    <div>
                      <h3 className="font-display font-bold text-lg text-slate-deep">
                        {exp.role}
                      </h3>
                      <p className="font-body text-sm font-semibold text-teal mt-0.5">
                        {exp.company}
                        {exp.location && (
                          <span className="text-slate-soft font-normal">
                            {" "}
                            · {exp.location}
                          </span>
                        )}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {exp.current && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-light text-teal-dark text-xs font-semibold">
                          <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                          Current
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 text-xs font-body text-slate-soft">
                        <Clock className="w-3 h-3" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-4 space-y-2">
                    {exp.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-teal flex-shrink-0 mt-2" />
                        <span className="font-body text-sm text-slate-mid">
                          {r}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {i < EXPERIENCES.length - 1 && (
                  <div className="sm:hidden h-4 w-px bg-border mx-auto my-2" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────

function Contact() {
  const contactItems = [
    {
      icon: Mail,
      label: "Email",
      value: "shameermuhammed674@gmail.com",
      href: "mailto:shameermuhammed674@gmail.com",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "+91 8593878116",
      href: "tel:+918593878116",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Trivandrum, Kerala, India",
      href: null,
    },
    {
      icon: Linkedin,
      label: "LinkedIn",
      value: "linkedin.com/in/shamseer-n-s",
      href: "https://linkedin.com/in/shamseer-n-s",
    },
  ];

  return (
    <SectionWrapper id="contact">
      <div data-ocid="contact.section">
        <div className="text-center mb-12">
          <h2 className="section-heading mb-4">Get In Touch</h2>
          <p className="font-body text-base md:text-xl text-slate-mid max-w-2xl mx-auto leading-relaxed">
            Let's build reliable and high-quality software together.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {contactItems.map(({ icon: Icon, label, value, href }) => (
            <div key={label} className="group">
              {href ? (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border hover:border-teal/40 hover:shadow-lg hover:shadow-teal/10 transition-all duration-300 hover:-translate-y-1 h-full"
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center mb-4 group-hover:bg-teal group-hover:shadow-md transition-all duration-300">
                    <Icon className="w-5 h-5 text-teal group-hover:text-white transition-colors duration-300" />
                  </div>
                  <p className="font-body text-xs font-semibold text-slate-soft uppercase tracking-wider mb-1">
                    {label}
                  </p>
                  <p className="font-body text-sm text-slate-deep font-medium break-all">
                    {value}
                  </p>
                </a>
              ) : (
                <div className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border h-full">
                  <div className="w-12 h-12 rounded-xl bg-teal-light flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5 text-teal" />
                  </div>
                  <p className="font-body text-xs font-semibold text-slate-soft uppercase tracking-wider mb-1">
                    {label}
                  </p>
                  <p className="font-body text-sm text-slate-deep font-medium">
                    {value}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────

function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer className="border-t border-border bg-card/50 py-8 px-4">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm font-body text-slate-soft">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-teal flex items-center justify-center text-white font-display font-bold text-xs">
            S
          </div>
          <span>© {year} Shameer N.S. All rights reserved.</span>
        </div>
        <span>
          

        </span>
      </div>
    </footer>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-background">
      
      {/* 🐞 QA Bug Cursor */}
      <BugFollower />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Tools />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
