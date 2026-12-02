import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { ArchThumb } from "@/components/ArchThumb";
import { SiteHeader, SiteFooter } from "@/components/SiteChrome";
import {
  profile,
  projects,
  publications,
  experience,
  skills,
  journey,
  certifications,
  achievements,
  certificates,
  currentlyLearning,
  SITE_URL,
} from "@/data/portfolio";

const title = "Rachit Jain — Portfolio";
const description =
  "AI Engineer at AIDENAI building GenAI, multi-agent systems, and production RAG. OpenAI Partner Network certified, 91% RAG accuracy, 200+ users served, IEEE published 2024 & 2026.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: `${SITE_URL}/newprofilephoto.jpeg` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: `${SITE_URL}/newprofilephoto.jpeg` },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: profile.name,
          jobTitle: "AI Engineer",
          worksFor: {
            "@type": "Organization",
            name: "AIDENAI",
          },
          alumniOf: "NMIMS Hyderabad",
          knowsAbout: ["Retrieval Augmented Generation", "Multi-Agent Systems", "AWS Bedrock"],
          url: `${SITE_URL}/`,
          image: `${SITE_URL}/newprofilephoto.jpeg`,
        }),
      },
    ],
  }),
  component: Index,
});

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded border border-border bg-surface px-2 py-1 font-mono text-[11px] text-muted-foreground">
      {children}
    </span>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteHeader />

      {/* HERO */}
      <section id="top" className="relative overflow-hidden border-b border-border/60">
        {/* Subtle architectural grid & ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_1px_1px,var(--color-border)_1px,transparent_0)] [background-size:28px_28px] opacity-45 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_35%,#000_45%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          <div className="absolute -top-24 left-1/4 h-[420px] w-[420px] rounded-full bg-brand/15 blur-3xl dark:bg-brand/20" />
          <div className="absolute -bottom-24 right-1/5 h-[360px] w-[360px] rounded-full bg-purple-500/10 blur-3xl dark:bg-purple-500/15" />
        </div>

        <div className="mx-auto max-w-6xl px-5 pb-14 pt-12 sm:px-6 sm:pb-20 sm:pt-20 md:pb-24 md:pt-24">
          <Reveal>
            <div className="grid items-center gap-10 md:grid-cols-[1fr_auto] md:gap-12 lg:gap-16">
              {/* Bio Content */}
              <div className="order-2 text-center md:order-1 md:text-left">
                {/* Status / Role Eyebrow Pill */}
                <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-foreground shadow-sm backdrop-blur">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                  </span>
                  <span>AI Engineer @ AIDENAI</span>
                  <span className="text-border">·</span>
                  <span className="text-muted-foreground">Hyderabad</span>
                </div>

                <h1 className="mt-5 font-mono text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
                  {profile.name}
                </h1>

                <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-brand sm:text-sm">
                  GenAI · Production RAG · Agentic AI · AWS
                </p>

                <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base md:mx-0">
                  {profile.tagline}
                </p>

                {/* Integrated Core Stack */}
                <div className="mt-5 flex flex-wrap items-center justify-center gap-1.5 md:justify-start">
                  {["Python", "AWS Bedrock", "LangGraph", "FastAPI", "React"].map((tech) => (
                    <Tag key={tech}>{tech}</Tag>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-2 rounded-md bg-brand px-5 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-white shadow-sm shadow-brand/25 transition-all hover:-translate-y-0.5 hover:opacity-95"
                  >
                    View Resume
                    <span aria-hidden="true">↓</span>
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="rounded-md border border-border bg-card/90 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="rounded-md border border-border bg-card/90 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
                  >
                    LinkedIn ↗
                  </a>
                  <a
                    href="#contact"
                    className="rounded-md border border-border bg-card/90 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider transition-all hover:-translate-y-0.5 hover:border-brand hover:text-brand"
                  >
                    Contact
                  </a>
                </div>
              </div>

              {/* Profile Portrait Card */}
              <div className="order-1 mx-auto shrink-0 md:order-2 md:mx-0">
                <div className="group relative rounded-2xl bg-gradient-to-br from-brand/25 via-border/60 to-purple-500/20 p-[1px] shadow-xl">
                  <div className="overflow-hidden rounded-[15px] bg-card p-2">
                    <div className="overflow-hidden rounded-xl bg-surface">
                      <img
                        src={profile.profilePhoto}
                        alt={profile.name}
                        className="h-44 w-44 object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] sm:h-52 sm:w-52 md:h-60 md:w-60 lg:h-64 lg:w-64"
                        loading="eager"
                        fetchPriority="high"
                      />
                    </div>
                    <div className="mt-2 flex items-center justify-between px-1.5 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      <span>OpenAI &amp; AWS Certified</span>
                      <span className="text-brand">IEEE ×2</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Key Metrics Strip */}
          <Reveal delay={100}>
            <div className="mt-12 grid grid-cols-1 divide-y divide-border overflow-hidden rounded-xl border border-border bg-card/85 shadow-sm backdrop-blur sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {profile.stats.map((s) => (
                <div
                  key={s.label}
                  className="px-5 py-4 text-center transition-colors hover:bg-surface/60 sm:py-5"
                >
                  <div className="font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    {s.value}
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-[11px]">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ABOUT / JOURNEY */}
      <section id="about" className="bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              About
            </p>
            <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
              From curious student to production AI.
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              I&apos;m an AI Engineer at AIDENAI and a 2026 B.Tech Computer Science &amp;
              Engineering (Data Science) graduate from SVKM&apos;s Narsee Monjee Institute of
              Management Studies (NMIMS) Hyderabad. I specialize in building RAG pipelines and AI
              systems that handle real users and real edge cases — not just notebook demos. My work
              has been peer-reviewed and published at IEEE twice.
            </p>
          </Reveal>

          <div className="mt-8 grid items-start gap-8 md:mt-12 md:grid-cols-[1.15fr_1fr] md:gap-10">
            {/* Journey Flowchart */}
            <Reveal delay={80}>
              <ol className="relative space-y-3">
                {journey.map((j, i) => {
                  const isLatest = i === journey.length - 1;
                  const stepNum = String(i + 1).padStart(2, "0");
                  return (
                    <li key={j.year} className="relative">
                      <div className="flex items-stretch gap-3 sm:gap-4">
                        {/* Flowchart Node & Connector Rail */}
                        <div className="flex flex-col items-center">
                          <div
                            className={`grid size-8 shrink-0 place-items-center rounded-lg border font-mono text-[11px] font-semibold sm:size-9 sm:text-xs ${
                              isLatest
                                ? "border-brand bg-brand text-white shadow-sm shadow-brand/25"
                                : "border-border bg-card text-muted-foreground"
                            }`}
                          >
                            {stepNum}
                          </div>
                          {i < journey.length - 1 && (
                            <div className="flex flex-1 flex-col items-center py-1">
                              <div className="w-px flex-1 bg-border" />
                              <svg
                                width="10"
                                height="8"
                                viewBox="0 0 10 8"
                                fill="none"
                                aria-hidden="true"
                                className="text-brand/70"
                              >
                                <path
                                  d="M1 1.5L5 5.5L9 1.5"
                                  stroke="currentColor"
                                  strokeWidth="1.5"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </div>
                          )}
                        </div>

                        {/* Flowchart Step Card */}
                        <div
                          className={`mb-1 flex-1 rounded-lg border p-3.5 transition-colors sm:p-4 ${
                            isLatest
                              ? "border-brand/50 bg-card shadow-sm"
                              : "border-border bg-card/85 hover:border-brand/50"
                          }`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-[10px] font-medium uppercase tracking-widest text-brand sm:text-[11px]">
                              {j.year}
                            </span>
                            {isLatest && (
                              <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2 py-0.5 font-mono text-[9px] font-medium uppercase tracking-wider text-brand">
                                <span className="size-1.5 rounded-full bg-brand" />
                                Current
                              </span>
                            )}
                          </div>
                          <div className="mt-1 font-mono text-sm font-semibold sm:text-base">
                            {j.title}
                          </div>
                          <div className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                            {j.body}
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </Reveal>

            {/* Credentials + Certs */}
            <Reveal delay={140}>
              <div className="space-y-3 sm:space-y-4">
                <div className="rounded-lg border border-border bg-card p-4 shadow-sm sm:p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-brand sm:text-[11px]">
                    Education
                  </p>
                  <p className="mt-2 font-mono text-sm font-semibold leading-snug sm:text-base">
                    {profile.education}
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  {certifications.map((c) => {
                    const hasLink = Boolean(c.link && c.link !== "#");
                    const cardBody = (
                      <>
                        <div className="min-w-0">
                          <p className="font-mono text-[9px] uppercase tracking-widest text-muted-foreground sm:text-[10px]">
                            {c.issuer}
                          </p>
                          <p className="mt-1 font-mono text-xs font-semibold leading-snug sm:text-sm">
                            {c.name}
                          </p>
                        </div>
                        {hasLink && (
                          <span
                            className="shrink-0 font-mono text-xs text-brand"
                            aria-hidden="true"
                          >
                            ↗
                          </span>
                        )}
                      </>
                    );
                    return hasLink ? (
                      <a
                        key={c.name}
                        href={c.link}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="flex items-start justify-between gap-2 rounded-lg border border-border bg-card p-3.5 transition-colors hover:border-brand"
                      >
                        {cardBody}
                      </a>
                    ) : (
                      <div
                        key={c.name}
                        className="flex items-start justify-between gap-2 rounded-lg border border-border bg-card p-3.5 transition-colors hover:border-brand"
                      >
                        {cardBody}
                      </div>
                    );
                  })}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              Selected Projects
            </p>
            <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
              Systems shipped, not demos.
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 sm:grid-cols-2 md:gap-6">
            {projects.map((p, i) => (
              <Reveal key={p.slug} delay={i * 60}>
                <Link
                  to="/projects/$slug"
                  params={{ slug: p.slug }}
                  className="group flex h-full flex-col rounded-lg border border-border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-lg sm:p-6"
                >
                  <div className="flex items-start justify-between gap-3 sm:gap-4">
                    <div>
                      <h3 className="font-mono text-base font-semibold tracking-tight sm:text-lg">
                        {p.name}
                      </h3>
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-[11px]">
                        {p.tagline}
                      </p>
                    </div>
                    {p.highlight ? (
                      <span className="shrink-0 rounded border border-brand px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-brand sm:text-[10px]">
                        {p.highlight}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
                    {p.problem}
                  </p>
                  <div className="mt-4 overflow-hidden rounded-md border border-border bg-surface sm:mt-5">
                    {p.cover ? (
                      <img
                        src={p.cover}
                        alt={`${p.name} interface screenshot`}
                        loading="eager"
                        fetchPriority="high"
                        className="h-32 w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03] sm:h-40"
                      />
                    ) : (
                      <ArchThumb label={p.name} />
                    )}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1 sm:mt-5 sm:gap-1.5">
                    {p.stack.slice(0, 4).map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                    {p.stack.length > 4 && (
                      <span className="text-[9px] text-muted-foreground sm:text-[10px]">
                        +{p.stack.length - 4}
                      </span>
                    )}
                  </div>
                  <span className="mt-4 font-mono text-[10px] uppercase tracking-widest text-brand sm:mt-6 sm:text-xs">
                    View Case Study{" "}
                    <span className="inline-block transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* PUBLICATIONS */}
      <section id="research" className="border-t border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              Research
            </p>
            <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
              IEEE publications.
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:gap-5">
            {publications.map((pub, i) => (
              <Reveal key={pub.title} delay={i * 60}>
                <div className="rounded-lg border border-border bg-card p-6 sm:p-8">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-brand sm:text-[11px]">
                    {pub.venue}
                  </span>
                  <h3 className="mt-3 max-w-3xl font-mono text-lg font-semibold tracking-tight sm:text-xl md:text-2xl">
                    {pub.title}
                  </h3>
                  <p className="mt-3 max-w-2xl text-xs text-muted-foreground sm:text-sm">
                    {pub.summary}
                  </p>
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-4 inline-block font-mono text-[10px] uppercase tracking-widest text-brand hover:underline sm:mt-6 sm:text-xs"
                  >
                    IEEE Xplore →
                  </a>
                  {pub.certificate && (
                    <div className="mt-4">
                      <a
                        href={pub.certificate.preview}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="font-mono text-[10px] uppercase tracking-widest text-brand hover:underline sm:mt-6 sm:text-xs"
                      >
                        View Certificate →
                      </a>
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              Experience
            </p>
            <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
              Where I've shipped from.
            </h2>
          </Reveal>
          <div className="mt-6 divide-y divide-border border-y border-border sm:mt-8">
            {experience.map((e, i) => (
              <Reveal key={e.org} delay={i * 80}>
                <div className="grid gap-2 py-4 sm:py-6 sm:grid-cols-[160px_1fr] md:grid-cols-[180px_1fr]">
                  <div className="flex flex-col items-start gap-2.5">
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-xs">
                      {e.period}
                    </div>
                    {e.logo &&
                      (() => {
                        const logoImg = (
                          <img
                            src={e.logo}
                            alt={`${e.org} logo`}
                            className={
                              e.logoInvertDark
                                ? "h-8 w-auto dark:brightness-0 dark:invert"
                                : e.logoLightBg
                                  ? "h-7 w-auto"
                                  : "h-11 w-auto"
                            }
                          />
                        );
                        const boxClass = `inline-flex items-center rounded-md border border-border px-2.5 py-1.5 ${
                          e.logoLightBg ? "bg-white" : "bg-card"
                        }`;
                        return e.orgUrl ? (
                          <a
                            href={e.orgUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            aria-label={`${e.org} website`}
                            className={`${boxClass} transition-colors hover:border-brand`}
                          >
                            {logoImg}
                          </a>
                        ) : (
                          <div className={boxClass}>{logoImg}</div>
                        );
                      })()}
                  </div>
                  <div>
                    <h3 className="font-mono text-sm font-semibold sm:text-base">
                      {e.role} —{" "}
                      {e.orgUrl ? (
                        <a
                          href={e.orgUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="text-muted-foreground transition-colors hover:text-brand"
                        >
                          {e.org} ↗
                        </a>
                      ) : (
                        <span className="text-muted-foreground">{e.org}</span>
                      )}
                    </h3>
                    <ul className="mt-2 space-y-1 text-xs text-muted-foreground sm:text-sm">
                      {e.points.map((pt) => (
                        <li key={pt}>— {pt}</li>
                      ))}
                    </ul>
                    {e.playStoreLink && (
                      <a
                        href={e.playStoreLink}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="mt-3 inline-flex items-center gap-2 rounded-md border border-border bg-card px-3 py-1.5 font-mono text-[10px] uppercase tracking-widest transition-colors hover:border-brand hover:text-brand sm:mt-4 sm:px-4 sm:py-2 sm:text-xs"
                      >
                        <img src="/playstore.png" alt="Google Play" className="size-4" />
                        View on Google Play
                        <span className="font-mono text-[9px] text-muted-foreground sm:text-xs">
                          ↗
                        </span>
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="stack" className="border-t border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              Stack
            </p>
            <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
              The ecosystem I build in.
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {skills.map((g, i) => (
              <Reveal key={g.group} delay={i * 60}>
                <div className="rounded-lg border border-border bg-card p-4 sm:p-5 h-full">
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-[11px]">
                    {g.group}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
                    {g.items.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section id="achievements" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              Achievements
            </p>
            <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
              Certifications & Recognitions.
            </h2>
          </Reveal>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-3">
            {[...achievements]
              .sort((a, b) => b.date.localeCompare(a.date))
              .map((a, i) => (
                <Reveal key={a.title} delay={i * 60}>
                  <a
                    href={a.credlyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card transition-all hover:border-brand hover:shadow-md"
                  >
                    <div className="relative flex items-center justify-center bg-surface px-2 py-2 sm:px-4 sm:py-3">
                      <img
                        src={a.imageUrl}
                        alt={a.title}
                        className="max-h-24 w-full object-contain sm:max-h-32"
                      />
                    </div>
                    <div className="flex flex-1 flex-col p-3 sm:p-4">
                      <h3 className="font-mono text-sm font-semibold sm:text-base">{a.title}</h3>
                      <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground sm:text-[11px]">
                        {a.issuer}
                      </p>
                      <p className="mt-auto pt-2 font-mono text-[10px] text-muted-foreground sm:text-xs">
                        {a.date}
                      </p>
                    </div>
                  </a>
                </Reveal>
              ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATES */}
      <section id="certificates" className="border-t border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              Certificates
            </p>
            <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
              Official Certifications.
            </h2>
          </Reveal>

          {/* Certificate Cards - 3-Column Grid */}
          <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
            {certificates.map((c, i) => (
              <Reveal key={c.title} delay={i * 60}>
                <a
                  href={c.pdfUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:-translate-y-0.5 hover:border-brand hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                    <img
                      src={c.previewUrl}
                      alt={`${c.title} preview`}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-4 sm:p-5">
                    <div className="mb-2 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-brand">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="12"
                        height="12"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                        <polyline points="14 2 14 8 20 8" />
                        <line x1="16" x2="8" y1="13" y2="13" />
                        <line x1="16" x2="8" y1="17" y2="17" />
                        <polyline points="10 9 9 9 8 9" />
                      </svg>
                      Verified Certificate
                    </div>
                    <h3 className="font-mono text-base font-bold tracking-tight sm:text-lg">
                      {c.title}
                    </h3>
                    <div className="mt-2 mb-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-medium">{c.issuer}</span>
                      <span className="h-3 w-px bg-border" />
                      <span className="font-mono uppercase tracking-wider">{c.date}</span>
                    </div>
                    <div className="mt-auto flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-brand sm:text-xs">
                      <span>View Certificate</span>
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        <polyline points="15 3 21 3 21 9" />
                        <line x1="10" x2="21" y1="14" y2="3" />
                      </svg>
                    </div>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>

          {/* Research Paper Certificates Section - Commented Out */}
          {/* 
          <Reveal delay={200}>
            <div className="mt-10 border-t border-border pt-8">
              <h3 className="font-mono text-sm font-semibold text-muted-foreground sm:text-base">
                Research Paper Certificates
              </h3>
              <div className="mt-4 grid gap-4 sm:mt-6 sm:grid-cols-2">
                {publications.map((pub, i) => (
                  pub.certificate && (
                    <Reveal key={pub.title} delay={i * 80}>
                      <a
                        href={pub.certificate.preview}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="group block overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-brand hover:shadow-lg hover:-translate-y-0.5"
                      >
                        <div className="aspect-video w-full overflow-hidden bg-background">
                          <img
                            src={pub.certificate.preview}
                            alt={`${pub.title} certificate preview`}
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <div className="p-4 sm:p-5">
                          <p className="font-mono text-[10px] uppercase tracking-widest text-brand sm:text-[11px]">
                            {pub.venue}
                          </p>
                          <h4 className="mt-1 font-mono text-base font-semibold sm:text-lg">
                            {pub.title}
                          </h4>
                          <div className="mt-3 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-brand sm:text-xs">
                            <span>View Certificate</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                              <polyline points="15 3 21 3 21 9" />
                              <line x1="10" x2="21" y1="14" y2="3" />
                            </svg>
                          </div>
                        </div>
                      </a>
                    </Reveal>
                  )
                ))}
              </div>
            </div>
          </Reveal>
          */}
        </div>
      </section>

      {/* CURRENTLY LEARNING */}
      <section id="learning" className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 md:py-20">
          <Reveal>
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-brand sm:text-xs">
              Currently Exploring
            </p>
            <h2 className="mt-3 font-mono text-xl font-semibold tracking-tight sm:text-2xl md:text-3xl">
              What I'm currently learning & building.
            </h2>
          </Reveal>
          <div className="mt-6 grid gap-4 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3 sm:gap-6">
            {currentlyLearning.map((l, i) => (
              <Reveal key={i} delay={i * 60}>
                <div className="rounded-lg border border-border bg-card p-4 sm:p-5 h-full">
                  <h3 className="font-mono text-base font-semibold">{l.topic}</h3>
                  <p className="mt-2 text-xs text-muted-foreground sm:text-sm">{l.description}</p>
                  <div className="mt-3 flex flex-wrap gap-1 sm:mt-3 sm:gap-1.5">
                    {l.tags.map((t) => (
                      <Tag key={t}>{t}</Tag>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
