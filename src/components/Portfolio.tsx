"use client";

import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Cloud,
  Code2,
  Database,
  FileScan,
  Folder,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  LayoutGrid,
  Mail,
  MapPin,
  Mic,
  Phone,
  Server,
  Sparkles,
  Workflow,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
  type SVGProps,
} from "react";
import {
  contactLinks,
  experienceCards,
  learning,
  profile,
  projects,
  sections,
  techGroups,
  type Project,
  type SectionId,
} from "@/lib/content";

const navIcons: Record<string, LucideIcon> = {
  zap: Zap,
  code: Code2,
  folder: Folder,
  briefcase: Briefcase,
  mail: Mail,
};

const techIcons: Record<string, LucideIcon> = {
  layout: LayoutGrid,
  server: Server,
  database: Database,
  cloud: Cloud,
};

const projectIcons: Record<string, LucideIcon> = {
  "dial-care": HeartPulse,
  nakshatra: Sparkles,
  aval: Mic,
  "document-extraction": FileScan,
  "adf-fabric": Workflow,
  sympo: CalendarDays,
};

const experienceIcons: Record<string, LucideIcon> = {
  "TechStar Group": Briefcase,
  "Dial Care": HeartPulse,
  Nakshatra: Sparkles,
  "Bhumi Chennai": HeartHandshake,
};

type BrandIconProps = SVGProps<SVGSVGElement> & { size?: number };

function GithubIcon({ size = 20, ...props }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.8 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.07.78 2.16 0 1.56-.01 2.82-.01 3.2 0 .3.21.66.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ size = 20, ...props }: BrandIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...props}
    >
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.72v20.56C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.72V1.72C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

const contactIcons: Record<string, ComponentType<BrandIconProps>> = {
  linkedin: LinkedinIcon,
  github: GithubIcon,
  mail: Mail,
  phone: Phone,
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const sectionPath: Record<SectionId, string> = {
  overview: `${basePath}/`,
  "tech-stack": `${basePath}/tech-stack`,
  projects: `${basePath}/projects`,
  experience: `${basePath}/experience`,
  contact: `${basePath}/contact`,
};

function sectionFromPath(pathname: string): SectionId {
  const clean = pathname.replace(/\/+$/, "") || "/";
  const relative =
    basePath && (clean === basePath || clean.startsWith(`${basePath}/`))
      ? clean.slice(basePath.length) || "/"
      : clean;
  const found = sections.find((section) => section.href === relative);
  return found?.id ?? "overview";
}

function Reveal({
  children,
  index = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  index?: number;
  className?: string;
  as?: "div" | "p" | "h1" | "h2" | "span";
}) {
  return (
    <Tag className={`reveal ${className}`} style={{ "--i": index } as CSSProperties}>
      {children}
    </Tag>
  );
}

function Clock() {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const update = () =>
      setTime(
        new Intl.DateTimeFormat("en-US", {
          hour: "numeric",
          minute: "2-digit",
          timeZone: "Asia/Kolkata",
        }).format(new Date()),
      );
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="header-clock" suppressHydrationWarning aria-label="Local time in Chennai">
      {time}
    </span>
  );
}

function Header({ onNavigate }: { onNavigate: (id: SectionId) => void }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <button className="wordmark" type="button" onClick={() => onNavigate("overview")}>
          <span className="live-dot" aria-hidden="true" />
          <span className="wordmark-name">{profile.handle}</span>
          <span className="wordmark-slash">/</span>
          <span className="wordmark-label">Portfolio</span>
        </button>

        <button
          className="mobile-status"
          type="button"
          onClick={() => onNavigate("contact")}
        >
          <span className="status-dot" aria-hidden="true" />
          Open to work
        </button>

        <div className="header-right">
          <Clock />
          <button
            className="avatar-chip"
            type="button"
            onClick={() => onNavigate("contact")}
            aria-label="Go to contact"
          >
            <Image
              src={`${basePath}/adhavan-avatar.jpg`}
              alt="Adhavan T S B"
              fill
              sizes="40px"
              className="avatar-image"
            />
            <span className="avatar-online" aria-hidden="true" />
          </button>
          <div className="header-identity">
            <span className="identity-name">{profile.handle}</span>
            <span className="identity-status">
              <span className="status-dot" aria-hidden="true" />
              Open to work
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

function DockNav({
  active,
  onNavigate,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  return (
    <nav className="dock" aria-label="Portfolio sections">
      <div className="dock-inner">
        {sections.map((section) => {
          const Icon = navIcons[section.icon];
          const isActive = active === section.id;
          return (
            <a
              key={section.id}
              className={`dock-link ${isActive ? "is-active" : ""}`}
              href={sectionPath[section.id]}
              onClick={(event) => {
                event.preventDefault();
                onNavigate(section.id);
              }}
              aria-current={isActive ? "page" : undefined}
            >
              <span className="dock-tile">
                <Icon size={20} strokeWidth={2} aria-hidden="true" />
              </span>
              <span className="dock-label">{section.label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function MobileTabs({
  active,
  onNavigate,
}: {
  active: SectionId;
  onNavigate: (id: SectionId) => void;
}) {
  return (
    <nav className="mobile-tabs" aria-label="Portfolio sections">
      {sections.map((section) => {
        const Icon = navIcons[section.icon];
        const isActive = active === section.id;
        return (
          <a
            key={section.id}
            className={`mobile-tab ${isActive ? "is-active" : ""}`}
            href={sectionPath[section.id]}
            onClick={(event) => {
              event.preventDefault();
              onNavigate(section.id);
            }}
            aria-current={isActive ? "page" : undefined}
          >
            <Icon size={20} strokeWidth={2} aria-hidden="true" />
            <span>{section.label}</span>
          </a>
        );
      })}
    </nav>
  );
}

function PanelHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="panel-heading">
      <Reveal as="h2" index={0}>
        {title}
      </Reveal>
      <Reveal as="p" index={1} className="panel-subtitle">
        {subtitle}
      </Reveal>
    </div>
  );
}

function ProjectCard({
  project,
  onDetails,
}: {
  project: Project;
  onDetails: (project: Project) => void;
}) {
  const Icon = projectIcons[project.slug] ?? Folder;
  return (
    <article className="featured-card">
      <div className="featured-card-top">
        <span className="category-label">
          <span className="tiny-dot" aria-hidden="true" />
          {project.categoryLabel}
        </span>
        <div className="card-actions">
          {project.demo ? (
            <a
              className="pill pill-solid"
              href={project.demo}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ) : (
            <button className="pill pill-solid" type="button" onClick={() => onDetails(project)}>
              Details <ArrowUpRight size={12} aria-hidden="true" />
            </button>
          )}
          {project.repo ? (
            <a
              className="pill pill-ghost"
              href={project.repo}
              target="_blank"
              rel="noreferrer"
            >
              Repo <ArrowUpRight size={12} aria-hidden="true" />
            </a>
          ) : (
            <span className="pill pill-ghost pill-muted">Private</span>
          )}
        </div>
      </div>
      <div className="featured-card-body">
        <span className="icon-tile project-accent" style={{ background: project.accent }}>
          <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
        </span>
        <div className="featured-copy">
          <button className="card-title-button" type="button" onClick={() => onDetails(project)}>
            <h3>{project.title}</h3>
            <ArrowRight size={15} aria-hidden="true" />
          </button>
          <p>{project.description}</p>
        </div>
      </div>
    </article>
  );
}

function ScrollRow({
  children,
  count,
  className = "",
  label,
  resetKey,
}: {
  children: ReactNode;
  count: number;
  className?: string;
  label: string;
  resetKey?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);

  const update = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    const progress = max > 0 ? track.scrollLeft / max : 0;
    setIndex(Math.round(progress * Math.max(count - 1, 0)));
    setAtStart(track.scrollLeft <= 4);
    setAtEnd(track.scrollLeft >= max - 4);
  };

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollTo({ left: 0 });
    setIndex(0);
    setAtStart(true);
    setAtEnd(track.scrollWidth <= track.clientWidth);
  }, [resetKey, count]);

  const scrollByCard = (direction: number) => {
    const track = trackRef.current;
    const card = track?.firstElementChild as HTMLElement | null;
    if (!track || !card) return;
    track.scrollBy({ left: direction * (card.offsetWidth + 16), behavior: "smooth" });
  };

  const goTo = (target: number) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    track.scrollTo({
      left: count <= 1 ? 0 : (target / (count - 1)) * max,
      behavior: "smooth",
    });
  };

  return (
    <div className={`scroll-row ${className}`}>
      <div
        className="scroll-track"
        ref={trackRef}
        onScroll={update}
        aria-label={label}
        role="region"
        tabIndex={0}
      >
        {children}
      </div>
      <div className="scroll-controls">
        <button
          type="button"
          className="round-button scroll-prev"
          onClick={() => scrollByCard(-1)}
          disabled={atStart}
          aria-label="Previous"
        >
          <ChevronLeft size={16} aria-hidden="true" />
        </button>
        <div className="scroll-dots">
          {Array.from({ length: count }).map((_, dot) => (
            <button
              key={dot}
              type="button"
              className={`scroll-dot ${dot === index ? "is-active" : ""}`}
              onClick={() => goTo(dot)}
              aria-label={`Go to slide ${dot + 1}`}
              aria-current={dot === index ? "true" : undefined}
            />
          ))}
        </div>
        <span className="scroll-counter">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button
          type="button"
          className="round-button scroll-next"
          onClick={() => scrollByCard(1)}
          disabled={atEnd}
          aria-label="Next"
        >
          <ChevronRight size={16} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function OverviewPanel({ onDetails }: { onDetails: (project: Project) => void }) {
  const featured = projects.filter((project) => project.featured);
  return (
    <div className="panel-inner overview-inner">
      <div className="hero-grid">
        <div className="hero-copy">
          <Reveal as="p" className="eyebrow" index={0}>
            {profile.eyebrow}
          </Reveal>
          <Reveal as="h1" className="hero-name" index={1}>
            {profile.name}
          </Reveal>
          <Reveal as="p" className="hero-tagline" index={2}>
            {profile.tagline}
          </Reveal>
          <Reveal as="p" className="hero-intro" index={3}>
            {profile.intro}
          </Reveal>
          <Reveal className="pill-row" index={4}>
            {profile.stack.map((item) => (
              <span className="pill pill-ghost" key={item}>
                {item}
              </span>
            ))}
          </Reveal>
          <Reveal className="pill-row status-row" index={5}>
            {profile.focus.map((item) => (
              <span className="pill pill-ghost focus-pill" key={item}>
                <span className="status-dot" aria-hidden="true" />
                {item}
              </span>
            ))}
          </Reveal>
        </div>

        <Reveal className="portrait-wrap" index={2}>
          <div className="portrait-glow" aria-hidden="true" />
          <Image
            src={`${basePath}/adhavan-cutout.png`}
            alt="Adhavan T S B"
            fill
            priority
            sizes="(max-width: 900px) 0px, 40vw"
            className="portrait-image"
          />
        </Reveal>
      </div>

      <div className="featured-grid">
        {featured.map((project, index) => (
          <Reveal key={project.slug} index={6 + index}>
            <ProjectCard project={project} onDetails={onDetails} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function TechStackPanel() {
  return (
    <div className="panel-inner stage-page">
      <PanelHeading
        title="Tech Stack"
        subtitle="Grouped by layer. Everything here has shipped in a real project."
      />
      <ScrollRow count={techGroups.length} className="tech-scroll" label="Technology groups">
        {techGroups.map((group, index) => {
          const Icon = techIcons[group.icon] ?? Code2;
          return (
            <Reveal key={group.index} index={2 + index} className="tech-reveal">
              <article className="tech-card">
                <div className="tech-card-top">
                  <span className="mono-label">
                    {group.index} / {group.kicker}
                  </span>
                  <span className="micro-pill">{group.tag}</span>
                </div>
                <div className="tech-card-title">
                  <span className="icon-tile icon-tile-small">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.subtitle}</p>
                  </div>
                </div>
                <div className="tech-pills">
                  {group.items.map((item) => (
                    <span className="tech-pill" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
                <div className="hairline" />
                <ul className="check-list">
                  {group.points.map((point) => (
                    <li key={point}>
                      <Check size={12} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </ScrollRow>
    </div>
  );
}

function ProjectsPanel({ onDetails }: { onDetails: (project: Project) => void }) {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Full Stack", "Data & AI", "Frontend"];
  const filtered = filter === "All" ? projects : projects.filter((project) => project.category === filter);

  return (
    <div className="panel-inner stage-page">
      <PanelHeading
        title="Projects"
        subtitle="Selected work across full-stack products, data platforms and the web."
      />
      <div className="filter-row">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            className={`filter-pill ${filter === item ? "is-active" : ""}`}
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
          >
            {item}
          </button>
        ))}
      </div>

      <ScrollRow
        count={filtered.length}
        className="project-scroll"
        label="Selected projects"
        resetKey={filter}
      >
        {filtered.map((project, index) => {
          const Icon = projectIcons[project.slug] ?? Folder;
          return (
            <Reveal key={project.slug} index={2 + index} className="project-reveal">
              <article className="project-card">
                <div className="project-card-top">
                  <span className="category-label">
                    <span className="tiny-dot" aria-hidden="true" />
                    {project.categoryLabel}
                  </span>
                  {project.demo && <span className="live-badge">LIVE</span>}
                </div>
                <div className="project-card-heading">
                  <span
                    className="icon-tile icon-tile-large project-accent"
                    style={{ background: project.accent }}
                  >
                    <Icon size={24} strokeWidth={1.7} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{project.title}</h3>
                  </div>
                </div>
                <p className="project-description">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.slice(0, 6).map((tech) => (
                    <span className="tech-pill" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="project-actions">
                  {project.demo ? (
                    <>
                      <a
                        className="pill pill-solid"
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Live Demo <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                      {project.repo && (
                        <a
                          className="pill pill-ghost"
                          href={project.repo}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Repo <ArrowUpRight size={12} aria-hidden="true" />
                        </a>
                      )}
                      <button
                        className="pill pill-ghost"
                        type="button"
                        onClick={() => onDetails(project)}
                      >
                        Details <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                    </>
                  ) : project.repo ? (
                    <>
                      <a
                        className="pill pill-solid"
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Repo <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                      <button
                        className="pill pill-ghost"
                        type="button"
                        onClick={() => onDetails(project)}
                      >
                        Details <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                    </>
                  ) : (
                    <>
                      <button
                        className="pill pill-solid"
                        type="button"
                        onClick={() => onDetails(project)}
                      >
                        Details <ArrowUpRight size={12} aria-hidden="true" />
                      </button>
                      <span className="pill pill-muted">Private</span>
                    </>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </ScrollRow>
    </div>
  );
}

function LearningContent({ compact = false }: { compact?: boolean }) {
  if (compact) {
    return (
      <>
        <div className="experience-top">
          <span className="mono-label experience-kind">{learning.kicker}</span>
          <span className="micro-pill">2020 — 2024</span>
        </div>
        <div className="experience-heading">
          <span className="icon-tile icon-tile-small">
            <GraduationCap size={20} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <div>
            <h3>{learning.title}</h3>
            <p>{learning.subtitle}</p>
          </div>
        </div>
        <p className="experience-description">{learning.description}</p>
        <ul className="check-list compact">
          {learning.points.slice(0, 3).map((point) => (
            <li key={point}>
              <Check size={12} aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="tech-pills learning-slide-tags">
          {learning.tags.slice(0, 3).map((tag) => (
            <span className="tech-pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <div className="learning-main">
        <span className="mono-label">{learning.kicker} / {learning.label}</span>
        <div className="learning-title">
          <span className="icon-tile icon-tile-large">
            <GraduationCap size={24} strokeWidth={1.7} aria-hidden="true" />
          </span>
          <div>
            <h3>{learning.title}</h3>
            <p>{learning.subtitle}</p>
          </div>
        </div>
        <p className="learning-description">{learning.description}</p>
        <div className="tech-pills">
          {learning.tags.map((tag) => (
            <span className="tech-pill" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      <ul className="check-list learning-points">
        {learning.points.map((point) => (
          <li key={point}>
            <Check size={12} aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function ExperiencePanel() {
  return (
    <div className="panel-inner experience-inner stage-page">
      <PanelHeading
        title="Experience"
        subtitle="The work, the builds and the people behind them."
      />
      <ScrollRow
        count={experienceCards.length + 1}
        className="experience-scroll"
        label="Experience highlights"
      >
        <Reveal className="experience-reveal learning-reveal" index={2}>
          <article className="experience-card learning-slide">
            <LearningContent compact />
          </article>
        </Reveal>
        {experienceCards.map((card, index) => {
          const Icon = experienceIcons[card.title] ?? Briefcase;
          return (
            <Reveal key={card.title} index={3 + index} className="experience-reveal">
              <article className="experience-card">
                <div className="experience-top">
                  <span className="mono-label experience-kind">{card.kind}</span>
                  <span className="micro-pill">{card.period}</span>
                </div>
                <div className="experience-heading">
                  <span className="icon-tile icon-tile-small">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <h3>{card.title}</h3>
                    <p>{card.role}</p>
                  </div>
                </div>
                <p className="experience-description">{card.description}</p>
                <ul className="check-list compact">
                  {card.points.map((point) => (
                    <li key={point}>
                      <Check size={12} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          );
        })}
      </ScrollRow>

      <Reveal className="learning-card learning-card-wide" index={7}>
        <LearningContent />
      </Reveal>
    </div>
  );
}

function ContactPanel() {
  return (
    <div className="panel-inner contact-inner">
      <div className="contact-copy">
        <Reveal as="h2" className="contact-heading" index={0}>
          Let&apos;s work together.
        </Reveal>
        <Reveal as="p" className="contact-intro" index={1}>
          I&apos;m open to full-time roles and freelance work across .NET, Angular, Azure and
          data engineering. If you have a problem worth building, my inbox is open.
        </Reveal>
        <Reveal className="pill-row status-row" index={2}>
          <span className="pill pill-ghost focus-pill">
            <span className="status-dot" aria-hidden="true" />
            Available for full-time &amp; freelance
          </span>
        </Reveal>
        <Reveal className="contact-actions" index={3}>
          <a className="pill pill-solid pill-large" href={`mailto:${profile.email}`}>
            Email me <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a
            className="pill pill-ghost pill-large"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
          >
            View GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </Reveal>
        <Reveal className="contact-location" index={4}>
          <MapPin size={14} aria-hidden="true" />
          {profile.location}
        </Reveal>
      </div>

      <div className="contact-list">
        {contactLinks.map((link, index) => {
          const Icon = contactIcons[link.icon] ?? Mail;
          const external = link.href.startsWith("http");
          return (
            <Reveal key={link.label} index={2 + index}>
              <a
                className="contact-row"
                href={link.href}
                target={external ? "_blank" : undefined}
                rel={external ? "noreferrer" : undefined}
              >
                <span className="contact-icon">
                  <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="contact-copy-small">
                  <span className="mono-label">{link.label}</span>
                  <span className="contact-value">{link.value}</span>
                </span>
                <ArrowUpRight className="contact-arrow" size={16} aria-hidden="true" />
              </a>
            </Reveal>
          );
        })}
      </div>
    </div>
  );
}

function ProjectDialog({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  return (
    <dialog
      ref={dialogRef}
      className="project-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      {project && (
        <div className="dialog-body">
          <div className="dialog-top">
            <span className="category-label">
              <span className="tiny-dot" aria-hidden="true" />
              {project.categoryLabel} / {project.year}
            </span>
            <button className="dialog-close" type="button" onClick={onClose} aria-label="Close">
              <X size={18} aria-hidden="true" />
            </button>
          </div>
          <h2>{project.title}</h2>
          <p className="dialog-lede">{project.description}</p>
          <div className="dialog-links">
            {project.demo && (
              <a className="pill pill-solid" href={project.demo} target="_blank" rel="noreferrer">
                Live Demo <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            )}
            {project.repo && (
              <a className="pill pill-ghost" href={project.repo} target="_blank" rel="noreferrer">
                Repository <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            )}
            <span className="dialog-role">{project.role}</span>
          </div>
          <div className="dialog-section">
            <h3>The build</h3>
            <p>{project.contribution}</p>
          </div>
          <div className="dialog-section">
            <h3>How it works</h3>
            <p>{project.implementation}</p>
            <code>{project.architecture}</code>
          </div>
          <div className="dialog-section">
            <h3>Highlights</h3>
            <ul className="check-list">
              {project.features.map((feature) => (
                <li key={feature}>
                  <Check size={12} aria-hidden="true" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="dialog-section">
            <h3>Stack</h3>
            <div className="tech-pills">
              {project.technologies.map((tech) => (
                <span className="tech-pill" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
          </div>
          {project.privateNote && <p className="dialog-note">{project.privateNote}</p>}
        </div>
      )}
    </dialog>
  );
}

export default function Portfolio({ initialSection }: { initialSection: SectionId }) {
  const [active, setActive] = useState<SectionId>(initialSection);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const activeIndex = sections.findIndex((section) => section.id === active);
  const activeRef = useRef(active);
  const wheelLock = useRef(false);
  const wheelDelta = useRef(0);
  const wheelIdle = useRef<ReturnType<typeof setTimeout> | null>(null);
  const wheelLockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const resetPanelScroll = useCallback((id: SectionId) => {
    document
      .querySelector<HTMLElement>(`#panel-${id} .panel-scroll`)
      ?.scrollTo({ top: 0 });
  }, []);

  const navigate = (id: SectionId) => {
    if (id === active) return;
    activeRef.current = id;
    setActive(id);
    window.history.pushState({ section: id }, "", sectionPath[id]);
    resetPanelScroll(id);
  };

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const onPopState = () => setActive(sectionFromPath(window.location.pathname));
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 901px)");

    const goToStep = (step: 1 | -1, fromWheel = false) => {
      if (fromWheel && wheelLock.current) return;
      const currentIndex = sections.findIndex((section) => section.id === activeRef.current);
      const next = sections[currentIndex + step];
      if (!next) return;

      activeRef.current = next.id;
      setActive(next.id);
      window.history.pushState({ section: next.id }, "", sectionPath[next.id]);
      resetPanelScroll(next.id);

      if (fromWheel) {
        wheelLock.current = true;
        if (wheelLockTimer.current) clearTimeout(wheelLockTimer.current);
        wheelLockTimer.current = setTimeout(() => {
          wheelLock.current = false;
        }, 700);
      }
    };

    const onWheel = (event: WheelEvent) => {
      if (!desktop.matches || event.ctrlKey || event.metaKey || event.altKey) return;
      if (document.querySelector("dialog[open]")) return;
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;

      const scroller = document.querySelector<HTMLElement>(
        `#panel-${activeRef.current} .panel-scroll`,
      );
      const atTop = !scroller || scroller.scrollTop <= 0;
      const atBottom =
        !scroller || scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
      if ((event.deltaY > 0 && !atBottom) || (event.deltaY < 0 && !atTop)) return;

      event.preventDefault();
      wheelDelta.current += event.deltaY;
      if (wheelIdle.current) clearTimeout(wheelIdle.current);
      wheelIdle.current = setTimeout(() => {
        wheelDelta.current = 0;
      }, 160);

      if (Math.abs(wheelDelta.current) >= 40) {
        const direction: 1 | -1 = wheelDelta.current > 0 ? 1 : -1;
        wheelDelta.current = 0;
        goToStep(direction, true);
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      if (document.querySelector("dialog[open]")) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;

      if (event.key === "PageDown" || event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        goToStep(1);
      } else if (event.key === "PageUp" || event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        goToStep(-1);
      }
    };

    let touchStart: { x: number; y: number } | null = null;

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1 || document.querySelector("dialog[open]")) {
        touchStart = null;
        return;
      }
      touchStart = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    };

    const onTouchEnd = (event: TouchEvent) => {
      if (!touchStart || event.changedTouches.length !== 1) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStart.x;
      const dy = touch.clientY - touchStart.y;
      touchStart = null;

      if (Math.abs(dy) < 60 || Math.abs(dy) < Math.abs(dx) * 1.2) return;

      const direction: 1 | -1 = dy < 0 ? 1 : -1;
      const scroller = document.querySelector<HTMLElement>(
        `#panel-${activeRef.current} .panel-scroll`,
      );
      const atTop = !scroller || scroller.scrollTop <= 0;
      const atBottom =
        !scroller || scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 1;
      if ((direction === 1 && !atBottom) || (direction === -1 && !atTop)) return;

      goToStep(direction);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
      if (wheelIdle.current) clearTimeout(wheelIdle.current);
      if (wheelLockTimer.current) clearTimeout(wheelLockTimer.current);
    };
  }, [resetPanelScroll]);

  useEffect(() => {
    const label = sections.find((section) => section.id === active)?.label;
    document.title =
      active === "overview"
        ? "Adhavan T S B — Full Stack Developer"
        : `${label} — Adhavan T S B`;
  }, [active]);

  return (
    <div className="app">
      <Header onNavigate={navigate} />
      <DockNav active={active} onNavigate={navigate} />

      <main className="stage">
        <div
          className="stage-track"
          style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
        >
          {sections.map((section) => {
            const isActive = active === section.id;
            return (
              <section
                key={section.id}
                id={`panel-${section.id}`}
                className="panel"
                data-active={isActive}
                aria-hidden={!isActive}
                inert={!isActive}
                aria-label={section.label}
              >
                <div className="panel-scroll">
                  {section.id === "overview" && (
                    <OverviewPanel onDetails={setSelectedProject} />
                  )}
                  {section.id === "tech-stack" && <TechStackPanel />}
                  {section.id === "projects" && (
                    <ProjectsPanel onDetails={setSelectedProject} />
                  )}
                  {section.id === "experience" && <ExperiencePanel />}
                  {section.id === "contact" && <ContactPanel />}
                </div>
              </section>
            );
          })}
        </div>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span className="footer-status">
            <span className="live-dot" aria-hidden="true" />
            Open to full-time &amp; freelance
          </span>
          <span className="footer-meta">
            {profile.location} <span aria-hidden="true">·</span> © 2026 Adhavan T S B
          </span>
        </div>
      </footer>

      <MobileTabs active={active} onNavigate={navigate} />
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
