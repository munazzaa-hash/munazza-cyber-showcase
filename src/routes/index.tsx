import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  BrainCircuit,
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  Globe,
  GraduationCap,
  KeyRound,
  Mail,
  Menu,
  ShieldCheck,
  Terminal,
  Wrench,
  X,
  type LucideIcon,
} from "lucide-react";
import { useState, type ReactNode } from "react";

import {
  aboutParagraphs,
  certification,
  education,
  interests,
  navLinks,
  profile,
  projects,
  skillGroups,
  type Project,
  type SkillGroup,
} from "../components/portfolio/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Munazza Ali — BS Cyber Security Portfolio" },
      {
        name: "description",
        content:
          "Munazza Ali is a first-semester BS Cyber Security student at NCSA, Air University, Islamabad — C++ fundamentals, CTF challenges, and web development projects.",
      },
      { property: "og:title", content: "Munazza Ali — BS Cyber Security Portfolio" },
      {
        property: "og:description",
        content:
          "Projects, skills and certifications of a first-semester Cyber Security student at Air University, Islamabad.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2.1c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.56-.29-5.25-1.28-5.25-5.69 0-1.26.45-2.29 1.19-3.09-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.12 3.06.74.8 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 ${open ? "border-b border-border bg-background/95 backdrop-blur-lg" : "glass"}`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#home"
          className="flex items-center gap-2 font-mono text-sm font-medium text-foreground"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-8 place-items-center rounded-lg border border-primary/40 bg-primary/10 text-primary">
            <ShieldCheck className="size-4" aria-hidden="true" />
          </span>
          <span>
            munazza<span className="text-primary">.ali</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-lg border border-input text-foreground lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <ul
          id="mobile-menu"
          className="mx-auto grid max-h-[calc(100dvh-4rem)] max-w-6xl gap-1 overflow-y-auto border-t border-border px-5 py-4 sm:px-8 lg:hidden"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 text-base text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </header>
  );
}

function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
      <div className="reveal mb-8 max-w-2xl sm:mb-12">
        <p className="font-mono text-xs tracking-widest text-primary uppercase">
          {index} <span className="text-muted-foreground">//</span> {label}
        </p>
        <h2 className="mt-3 text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
        {intro ? <p className="mt-4 text-base text-muted-foreground">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block max-w-full rounded-md border border-border bg-background/60 px-2.5 py-1 font-mono text-xs text-accent-soft">
      {children}
    </span>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-16">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="glow-orb pointer-events-none absolute -top-24 -left-24 size-96 bg-primary/25"
        aria-hidden="true"
      />
      <div
        className="glow-orb pointer-events-none absolute top-40 -right-24 size-96 bg-accent/30"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 py-14 sm:gap-14 sm:px-8 sm:py-20 lg:py-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
        <div className="min-w-0">
          <p className="inline-flex max-w-full items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 font-mono text-xs text-primary">
            <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
            {profile.badge}
          </p>
          <h1 className="mt-6 text-4xl leading-[1.05] font-bold text-foreground min-[375px]:text-5xl sm:text-7xl">
            Hi, I'm <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
            {profile.tagline}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#projects" className="btn-primary">
              View Projects <ArrowRight className="size-4" aria-hidden="true" />
            </a>
            <a href="#contact" className="btn-ghost">
              <Mail className="size-4" aria-hidden="true" /> Contact Me
            </a>
          </div>
        </div>

        <div className="card-glow min-w-0 overflow-hidden" aria-label="Profile summary">
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="size-3 rounded-full bg-destructive/80" aria-hidden="true" />
            <span className="size-3 rounded-full bg-chart-4/80" aria-hidden="true" />
            <span className="size-3 rounded-full bg-primary/80" aria-hidden="true" />
            <span className="ml-2 flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
              <Terminal className="size-3.5" aria-hidden="true" /> munazza@ncsa: ~
            </span>
          </div>
          <div className="space-y-4 p-5 font-mono text-sm leading-relaxed sm:p-6">
            <div>
              <p className="text-primary">$ whoami</p>
              <p className="text-foreground">munazza_ali</p>
            </div>
            <div>
              <p className="text-primary">$ cat profile.txt</p>
              <dl className="grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 text-foreground">
                <dt className="text-muted-foreground">program</dt>
                <dd>{education.short}</dd>
                <dt className="text-muted-foreground">semester</dt>
                <dd>First • BSCYS-F-26-B</dd>
                <dt className="text-muted-foreground">academy</dt>
                <dd>NCSA, Air University</dd>
                <dt className="text-muted-foreground">city</dt>
                <dd>Islamabad</dd>
              </dl>
            </div>
            <div>
              <p className="text-primary">$ ls interests/</p>
              <p className="text-accent-soft">ctf/ defense/ memory/ cpp/ web/</p>
            </div>
            <p className="text-primary">
              $ <span className="cursor-blink text-foreground">▍</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" index="01" label="about" title="About Me">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div className="reveal card-glow space-y-5 p-6 text-base leading-relaxed text-muted-foreground sm:p-8">
          {aboutParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <div className="reveal card-glow p-6 sm:p-8">
          <h3 className="text-lg font-semibold text-foreground">Core Interests</h3>
          <ul className="mt-5 grid gap-3">
            {interests.map((interest) => (
              <li key={interest} className="flex items-center gap-3 text-sm text-foreground">
                <span className="grid size-6 shrink-0 place-items-center rounded-md bg-primary/15 text-primary">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                {interest}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Education() {
  return (
    <Section id="education" index="02" label="education" title="Education">
      <div className="reveal relative pl-7 sm:pl-10">
        <span
          className="absolute top-2 bottom-2 left-2.5 w-px bg-linear-to-b from-primary via-accent to-transparent sm:left-3.5"
          aria-hidden="true"
        />
        <span
          className="absolute top-8 left-0 grid size-5 place-items-center rounded-full border border-primary bg-background sm:size-7"
          aria-hidden="true"
        >
          <span className="size-2 rounded-full bg-primary" />
        </span>

        <article className="card-glow p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 flex-col items-start gap-4 sm:flex-row">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                <GraduationCap className="size-6" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-semibold text-foreground sm:text-xl">
                  {education.degree}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{education.institution}</p>
              </div>
            </div>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-xs text-primary">
              {education.period}
            </span>
          </div>

          <p className="mt-6 font-mono text-sm text-accent-soft">{education.detail}</p>

          <div className="mt-6 border-t border-border pt-6">
            <h4 className="text-sm font-semibold text-foreground">Core first-semester courses</h4>
            <ul className="mt-3 flex flex-wrap gap-2">
              {education.courses.map((course) => (
                <li key={course}>
                  <Tag>{course}</Tag>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </Section>
  );
}

const skillIcons: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  globe: Globe,
  shield: ShieldCheck,
  wrench: Wrench,
};

function Skills() {
  return (
    <Section
      id="skills"
      index="03"
      label="skills"
      title="Technical Skills"
      intro="What I'm currently learning — shown with honest learning stages, not made-up percentages."
    >
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => {
          const Icon = skillIcons[group.icon];
          return (
            <article key={group.title} className="reveal card-glow flex flex-col p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent/20 text-accent-soft">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-foreground">{group.title}</h3>
                  <p className="font-mono text-xs text-muted-foreground">{group.note}</p>
                </div>
              </div>
              <ul className="mt-6 grid gap-3">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <span className="min-w-0 text-sm text-foreground">{skill.name}</span>
                    <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 font-mono text-xs text-primary">
                      {skill.stage}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

const projectIcons: Record<Project["icon"], LucideIcon> = {
  fortress: ShieldCheck,
  vault: KeyRound,
  memory: Cpu,
  algo: BrainCircuit,
  web: Globe,
};

function Projects() {
  return (
    <Section
      id="projects"
      index="04"
      label="projects"
      title="Featured Projects"
      intro="Academic and cyber security projects from my first semester."
    >
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const Icon = projectIcons[project.icon];
          return (
            <article
              key={project.title}
              className="reveal card-glow flex h-full flex-col p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-3">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/15 text-primary">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-mono text-xs text-muted-foreground">{project.kind}</span>
              </div>
              <h3 className="mt-5 text-xl font-semibold text-foreground">{project.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li key={tag}>
                    <Tag>{tag}</Tag>
                  </li>
                ))}
              </ul>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`View ${project.title} on GitHub`}
                className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-primary transition-colors hover:text-foreground"
              >
                <GithubIcon className="size-4" /> View on GitHub
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </article>
          );
        })}
      </div>
    </Section>
  );
}

function Certifications() {
  return (
    <Section
      id="certifications"
      index="05"
      label="certifications"
      title="Certifications & Achievements"
    >
      <article className="reveal card-glow relative overflow-hidden p-6 sm:p-10">
        <div
          className="pointer-events-none absolute -top-20 -right-20 size-64 rounded-full bg-accent/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative grid gap-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:items-center">
          <span className="grid size-16 place-items-center rounded-2xl border border-primary/40 bg-primary/10 text-primary">
            <Award className="size-8" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 font-mono text-xs text-primary">
              <BadgeCheck className="size-4" aria-hidden="true" /> Verified on LinkedIn
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-foreground">{certification.title}</h3>
            <p className="mt-1 font-mono text-sm text-accent-soft">
              {certification.event} • {certification.date}
            </p>
            <p className="mt-3 max-w-xl text-sm text-muted-foreground">{certification.summary}</p>
          </div>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-primary">
            <LinkedinIcon className="size-4" /> Verify on LinkedIn
          </a>
        </div>
      </article>
    </Section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      // Older browsers or blocked clipboard: fall back to a hidden text field.
      const field = document.createElement("textarea");
      field.value = profile.email;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      document.execCommand("copy");
      field.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <Section
      id="contact"
      index="06"
      label="contact"
      title="Let's Connect"
      intro="Instructors, classmates and internship reviewers — the best way to reach me is my university email."
    >
      <div className="reveal card-glow p-5 sm:p-10">
        <p className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
          University email
        </p>
        <div className="mt-3 grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <a
            href={`mailto:${profile.email}`}
            className="min-w-0 font-mono text-sm break-all text-foreground transition-colors hover:text-primary min-[375px]:text-base sm:text-2xl"
          >
            {profile.email}
          </a>
          <button type="button" onClick={copyEmail} className="btn-primary">
            {copied ? (
              <>
                <Check className="size-4" aria-hidden="true" /> Copied!
              </>
            ) : (
              <>
                <Copy className="size-4" aria-hidden="true" /> Copy Email
              </>
            )}
          </button>
        </div>
        <p className="sr-only" role="status">
          {copied ? "Email address copied to clipboard" : ""}
        </p>

        <div className="mt-8 grid gap-4 border-t border-border pt-8 sm:grid-cols-2">
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn-ghost">
            <LinkedinIcon className="size-4" /> LinkedIn
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="btn-ghost">
            <GithubIcon className="size-4" /> GitHub
            <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Section>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-8 text-sm text-muted-foreground sm:px-8">
          <p>© 2026 {profile.name}. BS Cyber Security, Air University.</p>
          <a href="#home" className="font-mono text-xs text-primary hover:text-foreground">
            back to top ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
