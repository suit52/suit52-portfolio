import {
  experience,
  profile,
  projects,
  skillGroups,
  techMarquee,
  timeline,
} from "./data/profile";

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full rounded-full bg-line/80 overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-accent to-glow transition-all duration-700"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub?: string;
}) {
  return (
    <div className="border border-line bg-panel/80 backdrop-blur px-4 py-3 rounded-lg">
      <p className="font-mono text-[10px] tracking-[0.2em] text-slate-400 uppercase">
        {label}
      </p>
      <p className="text-xl md:text-2xl font-semibold mt-1 text-glow">{value}</p>
      {sub ? (
        <p className="text-xs text-slate-400 mt-1 font-mono">{sub}</p>
      ) : null}
    </div>
  );
}

function Nav() {
  const items = [
    ["#identity", "Identity"],
    ["#inventory", "Skills"],
    ["#experience", "Experience"],
    ["#projects", "Projects"],
    ["#logs", "Journey"],
    ["#contact", "Contact"],
  ];
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-ink/85 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-14 flex items-center justify-between">
        <a href="#" className="font-mono text-sm tracking-widest text-glow">
          {profile.name.split(" ")[0].toUpperCase()}_
        </a>
        <nav className="hidden md:flex gap-6 text-xs font-mono tracking-wide text-slate-300">
          {items.map(([href, label]) => (
            <a key={href} href={href} className="hover:text-glow transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-mono border border-line px-3 py-1.5 rounded hover:border-glow/60"
        >
          GitHub
        </a>
      </div>
    </header>
  );
}

export default function App() {
  const marquee = [...techMarquee, ...techMarquee];

  return (
    <div className="scanlines min-h-screen">
      <Nav />

      <main className="grid-bg">
        {/* Hero */}
        <section id="identity" className="max-w-7xl mx-auto px-4 md:px-8 pt-16 pb-20">
          <p className="font-mono text-xs tracking-[0.25em] text-accent mb-4">
            Identity // Bio
          </p>

          <div className="grid lg:grid-cols-[1fr_280px] gap-10 items-start mb-8">
            <div>
              <p className="font-mono text-sm md:text-base text-glow mb-3 tracking-wide">
                {profile.introLine}
              </p>
              <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-4">
                <img
                  src="https://avatars.githubusercontent.com/u/68330085?v=4"
                  alt={profile.name}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-2xl border border-line object-cover"
                />
                <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight">
                  {profile.name}
                </h1>
              </div>
              <p className="text-lg text-slate-300 mb-6 max-w-2xl">{profile.tagline}</p>

              <div className="border border-line rounded-xl p-4 md:p-5 bg-panel/30 mb-6 max-w-2xl">
                <p className="font-mono text-[10px] tracking-[0.2em] text-accent uppercase mb-2">
                  Education
                </p>
                <p className="text-lg font-semibold text-slate-100">
                  {profile.education.degree},{" "}
                  <span className="text-glow">{profile.education.institute}</span>
                </p>
                <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                  {profile.education.detail}
                </p>
              </div>

              <div className="grid md:grid-cols-1 gap-4 max-w-3xl">
                {profile.bio.map((p) => (
                  <p
                    key={p.slice(0, 24)}
                    className="text-slate-300 leading-relaxed text-sm md:text-base border-l-2 border-accent/40 pl-4"
                  >
                    {p}
                  </p>
                ))}
              </div>
            </div>

            <figure className="relative w-full max-w-[280px] mx-auto lg:mx-0 lg:ml-auto">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-ink via-ink/40 to-transparent z-10 pointer-events-none" />
              <img
                src={profile.education.image}
                alt="IIT (ISM) Dhanbad campus"
                className="w-full aspect-[4/5] object-cover rounded-2xl border border-line opacity-55 grayscale contrast-125 brightness-90"
              />
              <figcaption className="relative z-20 mt-2 text-center font-mono text-[10px] text-slate-500 leading-snug">
                IIT (ISM) Dhanbad
              </figcaption>
            </figure>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 max-w-5xl">
            <StatCard label="EXP_YRS" value={`${profile.stats.experienceYears}`} sub="Years Experience" />
            <StatCard label="PRJ_CMP" value={profile.stats.projects} sub="Projects Shipped" />
            <StatCard label="CLOUD" value="AWS" sub={profile.stats.cloud} />
            <StatCard label="AVAIL" value={profile.stats.availability} sub="For New Opportunities" />
          </div>
        </section>

        {/* Skills */}
        <section id="inventory" className="border-y border-line bg-panel/40 py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <p className="font-mono text-xs tracking-[0.25em] text-accent mb-2">
              // SYSTEM_INVENTORY_V2.2
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Optimized for scalability & performance
            </h2>
            <p className="text-slate-400 text-sm mb-10 max-w-2xl">
              Core capabilities across backend, data, cloud, and system design.
            </p>

            <div className="grid md:grid-cols-2 gap-5">
              {skillGroups.map((group) => (
                <article
                  key={group.id}
                  className="border border-line rounded-xl p-5 bg-ink/60 hover:border-accent/30 transition-colors"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold">{group.title}</h3>
                    <span className="font-mono text-xs text-slate-500">
                      [{group.id}] DEVICE_NODE
                    </span>
                  </div>
                  <ul className="space-y-3">
                    {group.skills.map((skill) => (
                      <li key={skill.name}>
                        <div className="flex justify-between text-sm mb-1">
                          <span>{skill.name}</span>
                          <span className="font-mono text-slate-400">{skill.level}%</span>
                        </div>
                        <ProgressBar value={skill.level} />
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Marquee */}
        <section className="py-8 border-b border-line overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee w-max gap-8 font-mono text-sm text-slate-400">
            {marquee.map((tech, i) => (
              <span key={`${tech}-${i}`} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-glow" />
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="py-16 max-w-7xl mx-auto px-4 md:px-8 border-b border-line">
          <p className="font-mono text-xs tracking-[0.25em] text-accent mb-2">
            // WORK_HISTORY
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-10">Experience</h2>

          <div className="space-y-6 max-w-4xl">
            {experience.map((job) => (
              <article
                key={`${job.company}-${job.period}`}
                className="border border-line rounded-xl p-5 md:p-6 bg-panel/40 hover:border-accent/25 transition-colors"
              >
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-3">
                  <div>
                    <h3 className="text-lg md:text-xl font-bold">
                      <a
                        href={job.href}
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-glow transition-colors"
                      >
                        {job.company}
                      </a>
                    </h3>
                    <p className="text-slate-300 text-sm md:text-base mt-1">{job.role}</p>
                  </div>
                  <div className="text-left sm:text-right font-mono text-xs text-slate-500 shrink-0">
                    <p>{job.period}</p>
                    <p>{job.location}</p>
                  </div>
                </div>
                <ul className="space-y-2 text-sm text-slate-400 leading-relaxed">
                  {job.highlights.map((point) => (
                    <li key={point.slice(0, 48)} className="flex gap-2">
                      <span className="text-accent shrink-0">▸</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 max-w-7xl mx-auto px-4 md:px-8">
          <p className="font-mono text-xs tracking-[0.25em] text-accent mb-2">
            // SELECTED_BUILDS
          </p>
          <h2 className="text-2xl md:text-3xl font-bold mb-10">Featured work</h2>

          <div className="grid lg:grid-cols-3 gap-5">
            {projects.map((project) => (
              <a
                key={project.id}
                href={project.href}
                target="_blank"
                rel="noreferrer"
                className="group border border-line rounded-xl p-5 bg-panel/50 hover:border-glow/50 hover:-translate-y-1 transition-all duration-300 flex flex-col min-h-[280px]"
              >
                <div className="flex justify-between items-start gap-2 mb-3">
                  <span className="font-mono text-[10px] text-accent uppercase tracking-wider">
                    {project.category}
                  </span>
                  <span className="font-mono text-xs text-slate-500">{project.date}</span>
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-glow transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed flex-1">{project.summary}</p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-1 rounded border border-line text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Timeline */}
        <section id="logs" className="border-t border-line bg-panel/30 py-16">
          <div className="max-w-7xl mx-auto px-4 md:px-8">
            <p className="font-mono text-xs tracking-[0.25em] text-accent mb-2">
              // SYSTEM_LOGS_V3.0
            </p>
            <h2 className="text-2xl md:text-3xl font-bold mb-10">Commits & milestones</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {timeline.map((item) => (
                <MotionCard
                  key={item.year}
                  item={item}
                  className="border border-line rounded-lg p-4 bg-ink/70"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 max-w-7xl mx-auto px-4 md:px-8">
          <div className="border border-line rounded-2xl p-8 md:p-12 bg-gradient-to-br from-panel/80 to-ink text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Let&apos;s build something reliable</h2>
            <p className="text-slate-400 mb-8 max-w-xl mx-auto">
              Open to backend roles, consulting, and interesting engineering problems.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={profile.links.email}
                className="px-5 py-2.5 rounded-lg bg-glow text-ink font-semibold text-sm hover:opacity-90"
              >
                Email me
              </a>
              <a
                href={profile.links.medium}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg border border-line text-sm hover:border-glow/60"
              >
                Medium
              </a>
              <a
                href={profile.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-2.5 rounded-lg border border-line text-sm hover:border-glow/60"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-6 text-center text-xs text-slate-500 font-mono">
        © {new Date().getFullYear()} {profile.name} · System Status:{" "}
        <span className="text-glow">Operational</span>
      </footer>
    </div>
  );
}

function MotionCard({
  item,
  className,
}: {
  item: { year: string; label: string; detail: string };
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="font-mono text-accent text-sm mb-1">{item.year}</p>
      <h3 className="font-semibold text-lg mb-2">{item.label}</h3>
      <p className="text-sm text-slate-400">{item.detail}</p>
    </div>
  );
}