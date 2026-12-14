"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Disclosure from "./Disclosure";
import { useSiteInteractions } from "./use-site-interactions";
import previewImage from "../../public/images/expense-tracker-preview.png";

type IconName =
  | "github"
  | "linkedin"
  | "mail"
  | "arrow-up-right"
  | "arrow-right"
  | "arrow-down"
  | "copy"
  | "check"
  | "map-pin"
  | "smartphone"
  | "sun"
  | "moon";

function Icon({ name, size = 18, className }: { name: IconName; size?: number; className?: string }) {
  const common = {
    className,
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const
  };

  switch (name) {
    case "github":
      return <svg {...common}><path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 19 4.77 5.07 5.07 0 0 0 18.91 1S17.73.65 15 2.48a13.38 13.38 0 0 0-7 0C5.27.65 4.09 1 4.09 1A5.07 5.07 0 0 0 4 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 8 18.13V22" /></svg>;
    case "linkedin":
      return <svg {...common}><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></svg>;
    case "mail":
      return <svg {...common}><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m22 7-10 7L2 7" /></svg>;
    case "arrow-up-right":
      return <svg {...common}><path d="M7 17 17 7M7 7h10v10" /></svg>;
    case "arrow-down":
      return <svg {...common}><path d="M12 5v14m7-7-7 7-7-7" /></svg>;
    case "arrow-right":
      return <svg {...common}><path d="M5 12h14m-7-7 7 7-7 7" /></svg>;
    case "copy":
      return <svg {...common}><rect x="8" y="8" width="13" height="13" rx="2" /><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3" /></svg>;
    case "check":
      return <svg {...common}><path d="m5 12 4 4L19 6" /></svg>;
    case "map-pin":
      return <svg {...common}><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
    case "smartphone":
      return <svg {...common}><rect x="5" y="2" width="14" height="20" rx="2.5" /><path d="M11 18h2" /></svg>;
    case "sun":
      return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></svg>;
    case "moon":
      return <svg {...common}><path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" /></svg>;
  }
}


const NAV_ITEMS = [
  { id: "projects", label: "Projects" },
  { id: "stack", label: "Stack" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" }
];

/** Typed helpers for CSS custom properties used by the animations. */
const hero = (index: number) => ({ "--i": index }) as CSSProperties;
const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

const projects = [
  {
    number: "01",
    category: "FULL-STACK WEB APPLICATION",
    title: "AI Personal Finance Tracker",
    description:
      "A personal finance web app: track your money, see it in charts and ask an AI assistant about your spending.",
    highlights: [
      "JWT authentication with httpOnly cookies and bcrypt",
      "Relational data persistence with SQLAlchemy and PostgreSQL",
      "AI financial assistant powered by Groq and Llama 3.3 70B",
      "Interactive financial visualisations with Recharts"
    ],
    technologies: [
      "Next.js", "TypeScript", "Tailwind CSS", "Python", "FastAPI",
      "PostgreSQL", "SQLAlchemy", "Docker", "Pytest"
    ],
    github: "https://github.com/IsaacCantCode/monitor-financas",
    demo: "https://monitor-frontend-bajr.onrender.com/dashboard"
  },
  {
    number: "02",
    category: "CROSS-PLATFORM MOBILE APPLICATION",
    title: "FinTrack",
    description:
      "A cross-platform mobile app to follow your balance, spending by category and recent transactions.",
    highlights: [
      "Component-based React Native architecture",
      "Validated forms and structured state handling",
      "Interactive expense lists and categorisation",
      "Strict TypeScript configuration and ESLint"
    ],
    technologies: [
      "React Native", "Expo SDK 58", "React 19", "TypeScript",
      "React Navigation 7", "ESLint"
    ],
    github: "https://github.com/IsaacCantCode/FinTrack"
  }
];

const stackGroups = [
  {
    title: "Frontend & Mobile",
    description: "Interfaces and user experiences.",
    skills: ["TypeScript", "JavaScript", "React", "Next.js", "React Native", "Expo", "Tailwind CSS", "HTML & CSS"]
  },
  {
    title: "Backend & Data",
    description: "Application logic and persistence.",
    skills: ["Python", "FastAPI", "Node.js", "SQL", "PostgreSQL", "MySQL", "SQLAlchemy", "REST APIs"]
  },
  {
    title: "DevOps & Workflow",
    description: "Development and delivery.",
    skills: ["Git & GitHub", "Docker", "GitHub Actions", "Pytest", "ESLint", "VS Code", "Agile / Scrum", "CI/CD"]
  }
];

export default function Home() {
  const [copied, setCopied] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [indicator, setIndicator] = useState({ x: 0, w: 0, visible: false });
  const navRef = useRef<HTMLElement>(null);
  const { activeSection, scrolled } = useSiteInteractions();

  /* Theme is applied before paint by the inline script in layout.tsx; here we only mirror it. */
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === "dark" ? "dark" : "light");
  }, []);

  /* Sliding nav indicator follows the active section. */
  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const measure = () => {
      const active = nav.querySelector<HTMLAnchorElement>(`a[href="#${activeSection}"]`);
      const link = active ?? nav.querySelector<HTMLAnchorElement>("a");
      if (!link) return;
      setIndicator({ x: link.offsetLeft, w: link.offsetWidth, visible: Boolean(active) });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeSection]);

  /* Theme switch: circular reveal from the button (View Transitions API) with graceful fallback. */
  function toggleTheme(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      setTheme(next);
      try { window.localStorage.setItem("portfolio-theme", next); } catch { /* storage unavailable */ }
    };

    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void>; finished: Promise<void> };
    };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduce) { apply(); return; }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    root.classList.add("theme-switching");
    const transition = doc.startViewTransition(() => { flushSync(apply); });
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 700, easing: "cubic-bezier(.16,1,.3,1)", pseudoElement: "::view-transition-new(root)" }
        );
      })
      .catch(() => { /* transition skipped */ });
    transition.finished.finally(() => root.classList.remove("theme-switching"));
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText("isaacjoaquim100@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = "mailto:isaacjoaquim100@gmail.com";
    }
  }

  /* Project card: cursor-following spotlight. */
  function handleSpotlight(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  /* Phone mockup: subtle 3D tilt that follows the cursor. */
  function handleTilt(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;
    const frame = event.currentTarget.querySelector<HTMLElement>(".mobile-frame");
    if (!frame) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    frame.style.setProperty("--ry", `${(px * 16).toFixed(2)}deg`);
    frame.style.setProperty("--rx", `${(-py * 12).toFixed(2)}deg`);
  }

  function resetTilt(event: ReactPointerEvent<HTMLDivElement>) {
    const frame = event.currentTarget.querySelector<HTMLElement>(".mobile-frame");
    frame?.style.setProperty("--ry", "0deg");
    frame?.style.setProperty("--rx", "0deg");
  }

  return (
    <main>
      <div className="scroll-progress" aria-hidden="true" />

      <header className={`topbar${scrolled ? " is-scrolled" : ""}`}>
        <a href="#home" className="brand">Isaac Joaquim<span>.</span></a>
        <nav className="nav-links" aria-label="Main navigation" ref={navRef}>
          <span
            className={`nav-indicator${indicator.visible ? " is-visible" : ""}`}
            style={{ width: indicator.w, transform: `translateX(${indicator.x}px)` }}
            aria-hidden="true"
          />
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? "is-active" : undefined}
              aria-current={activeSection === item.id ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <button type="button" className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            <Icon name="moon" size={17} className="icon-moon" />
            <Icon name="sun" size={17} className="icon-sun" />
          </button>
          <a href="https://github.com/IsaacCantCode" target="_blank" rel="noopener noreferrer" className="nav-github" aria-label="GitHub profile">
            <Icon name="github" size={19} />
          </a>
        </div>
      </header>

      <section id="home" className="hero section-container">
        <div className="availability hero-anim" style={hero(0)}><span className="availability-dot" />Available for a 600-hour internship from February 2027</div>
        <div className="hero-content">
          <p className="eyebrow hero-anim" style={hero(1)}>ALMADA · PORTUGAL</p>
          <h1>
            <span className="h1-line hero-anim" style={hero(2)}>Web &amp; Mobile</span>
            <span className="h1-line h1-muted hero-anim" style={hero(3)}>Developer.</span>
          </h1>
          <p className="hero-description hero-anim" style={hero(4)}>
            Final-year student at Instituto Piaget.<br className="desktop-break" />
            I build full-stack web apps and cross-platform mobile apps with TypeScript, React and Python.
          </p>
          <div className="hero-actions hero-anim" style={hero(5)}>
            <a href="#projects" className="button button-dark">View Projects <Icon name="arrow-up-right" size={16} /></a>
            <a href="https://github.com/IsaacCantCode" target="_blank" rel="noopener noreferrer" className="text-link"><Icon name="github" size={17} />GitHub</a>
            <a href="https://www.linkedin.com/in/isaacjoaquim" target="_blank" rel="noopener noreferrer" className="text-link"><Icon name="linkedin" size={17} />LinkedIn</a>
            <a href="/Isaac_Joaquim_CV.pdf" target="_blank" rel="noopener noreferrer" className="text-link">Download CV <Icon name="arrow-up-right" size={15} /></a>
          </div>
        </div>
        <div className="hero-bottom hero-anim" style={hero(7)}><span>SCROLL TO EXPLORE</span><a href="#projects" aria-label="Scroll to projects"><Icon name="arrow-down" size={17} /></a></div>
      </section>

      <section id="projects" className="section section-container">
        <div className="section-heading" data-reveal>
          <div><p className="eyebrow">PROJECTS</p><h2>Things I&apos;ve built.</h2></div>
          <p className="section-side-note">One web app and one mobile app.</p>
        </div>

        <div className="projects-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number} data-reveal onPointerMove={handleSpotlight}>
              <div className="project-header"><span className="project-number">{project.number} / 02</span><span className="project-category">{project.category}</span></div>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              {project.number === "02" && (
                <div className="mobile-preview-area" onPointerMove={handleTilt} onPointerLeave={resetTilt}>
                  <div className="mobile-frame" data-parallax>
                    <div className="mobile-island" />
                    <div className="mobile-screen">
                      <Image
                        src={previewImage}
                        alt="FinTrack mobile app showing total balance, spending by category and recent transactions"
                        className="mobile-screenshot"
                        sizes="220px"
                        placeholder="blur"
                      />
                    </div>
                  </div>
                  <span className="preview-caption">FINTRACK · MOBILE PREVIEW</span>
                </div>
              )}

              <div className="project-details">
                <div className="project-highlights">
                  <h4>Architecture &amp; highlights</h4>
                  <ul>{project.highlights.map((highlight, index) => <li key={highlight} data-reveal style={delay(index * 90)}><span className="list-dot" />{highlight}</li>)}</ul>
                </div>
                <Disclosure
                  className="project-tech"
                  trigger={<><span>TECHNOLOGIES</span><span className="reveal-meta">{project.technologies.length} tools <span className="reveal-plus">+</span></span></>}
                >
                  <div className="tech-pills">
                    {project.technologies.map((technology, index) => (
                      <span key={technology} className="tech-pill" style={hero(index)}>{technology}</span>
                    ))}
                  </div>
                </Disclosure>
              </div>

              <div className="project-actions">
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="button button-dark"><Icon name="github" size={16} />Source Code <Icon name="arrow-up-right" size={14} /></a>
                {"demo" in project && project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="button button-light">Live Demo <Icon name="arrow-up-right" size={15} /></a>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="stack" className="section stack-section">
        <div className="section-container">
          <div className="section-heading" data-reveal>
            <div><p className="eyebrow">TECHNICAL SKILLS</p><h2>Tools I work with.</h2></div>
            <p className="section-side-note">Technologies I use in my projects.</p>
          </div>
          <div className="stack-grid">
            {stackGroups.map((group, index) => (
              <Disclosure
                className="stack-card"
                key={group.title}
                revealDelay={index * 110}
                trigger={
                  <>
                    <span className="stack-index">0{index + 1}</span>
                    <span className="stack-card-title">{group.title}</span>
                    <span className="stack-card-description">{group.description}</span>
                    <span className="stack-divider" />
                    <span className="reveal-meta">Explore skills <span className="reveal-plus">+</span></span>
                  </>
                }
              >
                <div className="stack-skills">{group.skills.map((skill, skillIndex) => <span key={skill} style={hero(skillIndex)}>{skill}</span>)}</div>
              </Disclosure>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section section-container">
        <div className="about-grid">
          <div data-reveal><p className="eyebrow">ABOUT</p><h2>A bit about me.</h2></div>
          <div className="about-content">
            <p data-reveal style={delay(80)}>I&apos;m a final-year Web, Devices &amp; Mobile Applications Programming student at Instituto Piaget (CTeSP, expected June 2027). I focus on practical software for web and mobile.</p>
            <p data-reveal style={delay(160)}>I also spent over a year in multilingual customer support and fraud prevention (Kaizen Gaming, via Concentrix), which taught me to solve problems under pressure and communicate clearly.</p>
            <p data-reveal style={delay(240)}>I&apos;m looking for a 600-hour curricular internship starting February 2027, in a team where I can build real products and keep learning.</p>
            <div className="education-note" data-reveal style={delay(320)}><span className="education-line" /><div><strong>Instituto Piaget</strong><span>CTeSP · Web, Devices &amp; Mobile Applications Programming</span></div></div>
          </div>
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <div className="section-container">
          <div className="contact-heading" data-reveal>
            <p className="eyebrow">CONTACT</p>
            <h2>Let&apos;s talk.</h2>
            <p>Available for a 600-hour curricular internship starting February 2027.</p>
          </div>
          <div className="contact-card" data-reveal style={delay(140)}>
            <div className="contact-email">
              <div><span className="contact-label">EMAIL</span><a href="mailto:isaacjoaquim100@gmail.com">isaacjoaquim100@gmail.com</a></div>
              <button type="button" onClick={copyEmail} className="copy-button" aria-label="Copy email address">
                <span className="copy-icon" key={copied ? "done" : "idle"}><Icon name={copied ? "check" : "copy"} size={17} /></span>
                <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
              </button>
            </div>
            <div className="contact-divider" />
            <div className="contact-links">
              <a href="https://github.com/IsaacCantCode" target="_blank" rel="noopener noreferrer"><Icon name="github" />GitHub <Icon name="arrow-up-right" size={14} /></a>
              <a href="https://www.linkedin.com/in/isaacjoaquim" target="_blank" rel="noopener noreferrer"><Icon name="linkedin" />LinkedIn <Icon name="arrow-up-right" size={14} /></a>
              <div className="contact-location"><Icon name="map-pin" />Almada / Lisbon, Portugal</div>
            </div>
          </div>
          <footer className="footer" data-reveal>
            <a href="#home" className="brand">Isaac Joaquim<span>.</span></a>
            <span>Built with Next.js</span>
            <span>© {new Date().getFullYear()} Isaac Joaquim</span>
          </footer>
        </div>
      </section>
    </main>
  );
}