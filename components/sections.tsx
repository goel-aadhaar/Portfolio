import Image from "next/image";
import { Github, Linkedin, Mail, MapPin, Twitter } from "lucide-react";
import { ResumeButton } from "@/components/resume-modal";
import { Container, Eyebrow, Section, Tag, TextLink, buttonSecondary, buttonSecondaryNight } from "@/components/ui";
import { ACHIEVEMENTS, EDUCATION, EXPERIENCE, PERSON, PROJECTS, SKILLS, STATS } from "@/lib/data";

const enter = (i: number) => ({ "--enter-i": i }) as React.CSSProperties;

export function Hero() {
  return (
    <section id="top" className="bg-blueprint border-b border-line">
      <Container className="py-16 sm:py-24">
        <div className="enter" style={enter(0)}>
          <Eyebrow>
            {PERSON.role} · {PERSON.location}
          </Eyebrow>
        </div>
        <h1 className="enter mt-6 text-display-xl" style={enter(1)}>
          {PERSON.name}
        </h1>
        <p className="enter mt-6 max-w-2xl text-lead text-ink-2" style={enter(2)}>
          {PERSON.tagline}
        </p>
        <div className="enter mt-8 flex flex-wrap gap-3" style={enter(3)}>
          <ResumeButton />
          <a href={PERSON.github} target="_blank" rel="noopener noreferrer" className={buttonSecondary}>
            <Github aria-hidden className="size-4" strokeWidth={1.6} /> GitHub
          </a>
        </div>
        <dl className="hairline-grid hairline-grid-surface enter mt-14 grid-cols-2 lg:grid-cols-4" style={enter(4)}>
          {STATS.map((s) => (
            <div key={s.label} className="p-5 sm:p-6">
              <dd className="font-display text-h2 leading-none">{s.value}</dd>
              <dt className="mt-3 font-mono text-label uppercase text-ink-3">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function Experience() {
  return (
    <Section id="experience" tone="surface" index="01" eyebrow="Experience" title="Where I've shipped production code.">
      <ol className="divide-y divide-line border-y border-line">
        {EXPERIENCE.map((job) => (
          <li key={job.company} className="grid gap-6 py-10 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <p className="font-mono text-label uppercase text-ink-3">{job.period}</p>
              <p className="mt-1 text-sm text-ink-3">{job.location}</p>
              {job.current ? (
                <p className="mt-3 inline-flex items-center gap-2 font-mono text-[0.7rem] text-signal-ink uppercase">
                  <span aria-hidden className="size-1.5 rounded-full bg-signal" /> Current
                </p>
              ) : null}
            </div>
            <div className="lg:col-span-8">
              <div className="flex items-center gap-3">
                {job.logo ? <Image src={job.logo} alt="" width={32} height={32} className="size-8 rounded-xs object-contain" /> : null}
                <h3 className="text-h3">{job.company}</h3>
              </div>
              <p className="mt-1 font-medium text-ink-2">{job.role}</p>
              <p className="mt-4 max-w-2xl text-ink-2">{job.description}</p>
              {job.metrics.length ? (
                <dl className="hairline-grid mt-6 sm:grid-cols-3">
                  {job.metrics.map((m) => (
                    <div key={m.label} className="p-4">
                      <dd className="font-display text-h3 text-signal-ink">{m.value}</dd>
                      <dt className="mt-1 text-sm font-medium">{m.label}</dt>
                      <p className="mt-1 text-sm text-ink-3">{m.detail}</p>
                    </div>
                  ))}
                </dl>
              ) : null}
              {job.highlights.length ? (
                <ul className="mt-5 list-disc space-y-2 pl-5 text-ink-2 marker:text-ink-3">
                  {job.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              ) : null}
              <ul className="mt-5 flex flex-wrap gap-1.5" aria-label="Stack">
                {job.stack.map((t) => (
                  <li key={t}>
                    <Tag>{t}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Projects() {
  return (
    <Section id="projects" index="02" eyebrow="Projects" title="Systems I've designed and built.">
      <ul className="hairline-grid lg:grid-cols-2">
        {PROJECTS.map((p) => (
          <li key={p.id} className="flex flex-col p-6 sm:p-8">
            <p className="font-mono text-label uppercase text-ink-3">
              {p.id} / {p.category}
            </p>
            <h3 className="mt-4 text-h3">{p.title}</h3>
            <p className="mt-3 text-ink-2">{p.description}</p>
            <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-ink-2 marker:text-ink-3">
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <dl className="mt-6 grid grid-cols-2 gap-px border border-line bg-line">
              {[
                [p.users, p.usersLabel],
                [p.metric, p.metricLabel],
              ].map(([v, l]) => (
                <div key={l} className="bg-surface p-4">
                  <dd className="font-display text-h3 text-signal-ink">{v}</dd>
                  <dt className="mt-1 text-sm text-ink-3">{l}</dt>
                </div>
              ))}
            </dl>
            <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Tech">
              {p.tech.map((t) => (
                <li key={t}>
                  <Tag>{t}</Tag>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-4">
              <TextLink href={p.link}>View on GitHub</TextLink>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

const SKILL_LABELS: Record<keyof typeof SKILLS, string> = {
  languages: "Languages",
  backend: "Backend",
  databases: "Databases",
  cloud: "Cloud & DevOps",
  ai: "AI",
  frontendTesting: "Frontend & testing",
  coreCs: "Core CS",
};

export function Skills() {
  return (
    <Section id="skills" index="04" eyebrow="Skills" title="Tools I work with.">
      <dl className="hairline-grid sm:grid-cols-2 lg:grid-cols-3">
        {(Object.keys(SKILLS) as (keyof typeof SKILLS)[]).map((k) => (
          <div key={k} className="p-6 last:col-span-full">
            <dt className="font-mono text-label uppercase text-ink-3">{SKILL_LABELS[k]}</dt>
            <dd className="mt-4 flex flex-wrap gap-1.5">
              {SKILLS[k].map((s) => (
                <Tag key={s}>{s}</Tag>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" tone="surface" index="05" eyebrow="Education" title="Background and achievements.">
      <div className="grid gap-px border border-line bg-line lg:grid-cols-2">
        <div className="bg-surface p-6 sm:p-8">
          <p className="font-mono text-label uppercase text-ink-3">{EDUCATION.expected}</p>
          <h3 className="mt-4 text-h3">{EDUCATION.institution}</h3>
          <p className="mt-2 text-ink-2">{EDUCATION.degree}</p>
          <p className="mt-6 font-display text-h3 text-signal-ink">{EDUCATION.cgpa}</p>
          <p className="mt-1 text-sm text-ink-3">CGPA</p>
        </div>
        <ul className="divide-y divide-line bg-surface">
          {ACHIEVEMENTS.map((a) => (
            <li key={a.title} className="p-6 sm:p-8">
              <h3 className="text-h3">{a.title}</h3>
              <p className="mt-2 text-ink-2">{a.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Footer() {
  const links = [
    { href: `mailto:${PERSON.email}`, label: "Email", Icon: Mail, external: false },
    { href: PERSON.linkedin, label: "LinkedIn", Icon: Linkedin, external: true },
    { href: PERSON.github, label: "GitHub", Icon: Github, external: true },
    { href: PERSON.twitter, label: "X", Icon: Twitter, external: true },
  ];
  return (
    <footer className="bg-night py-16 text-snow">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="font-display text-h3">{PERSON.name}</p>
          <p className="mt-2 flex items-center gap-2 text-sm text-snow-2">
            <MapPin aria-hidden className="size-4" strokeWidth={1.6} /> {PERSON.location}
          </p>
          <p className="mt-6 font-mono text-label uppercase text-snow-2">
            © {new Date().getFullYear()} {PERSON.name}
          </p>
        </div>
        <ul className="flex flex-wrap gap-3">
          {links.map(({ href, label, Icon, external }) => (
            <li key={label}>
              <a href={href} className={buttonSecondaryNight} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                <Icon aria-hidden className="size-4" strokeWidth={1.6} /> {label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
