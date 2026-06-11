import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowDown,
  ArrowRight,
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  ExternalLink,
  GitBranch,
  GraduationCap,
  Mail,
  Menu,
  Rocket,
  Send,
  Smartphone,
  Sparkles,
  TerminalSquare,
  Wrench,
  X,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const navItems = ["About", "Skills", "Projects", "Experience", "Education", "Contact"];
const titles = ["Software Developer", "Full Stack Developer", "AI Enthusiast", "Problem Solver"];

const stats = [
  { value: "20+", label: "Projects Built" },
  { value: "10+", label: "Core Technologies" },
  { value: "3+", label: "Internship Highlights" },
  { value: "100%", label: "Builder Mindset" },
];

const journey = [
  {
    year: "2023",
    title: "Started Building Production-Minded Web Apps",
    text: "Focused on strong fundamentals, clean interfaces, and practical software delivery.",
  },
  {
    year: "2024",
    title: "Expanded Into Full Stack Engineering",
    text: "Designed end-to-end systems with React, APIs, databases, authentication, and deployment.",
  },
  {
    year: "2025",
    title: "Deepened AI and Product Thinking",
    text: "Explored intelligent features, automation, and polished UX patterns for real user workflows.",
  },
];

const skillGroups = [
  {
    name: "Frontend",
    icon: Code2,
    skills: ["React", "TypeScript", "Tailwind CSS", "Framer Motion", "Next.js"],
  },
  {
    name: "Backend",
    icon: TerminalSquare,
    skills: ["Node.js", "Express", "REST APIs", "Authentication", "Cloud Functions"],
  },
  {
    name: "AI & Machine Learning",
    icon: BrainCircuit,
    skills: ["Python", "LLM Apps", "Prompting", "Data Processing", "Model APIs"],
  },
  {
    name: "Mobile Development",
    icon: Smartphone,
    skills: ["React Native", "Responsive UI", "Mobile UX", "PWA", "App Prototyping"],
  },
  {
    name: "Databases",
    icon: Database,
    skills: ["MongoDB", "PostgreSQL", "Firebase", "Supabase", "Prisma"],
  },
  {
    name: "Tools & Technologies",
    icon: Wrench,
    skills: ["Git", "Vercel", "Docker", "Figma", "CI/CD"],
  },
];

const projects = [
  {
    title: "AI Career Intelligence Platform",
    type: "Featured",
    description:
      "A full stack career assistant that analyzes resumes, recommends learning paths, and generates interview preparation plans.",
    stack: ["React", "TypeScript", "AI APIs", "Node.js", "PostgreSQL"],
    visual: "neural",
  },
  {
    title: "Realtime Collaboration Suite",
    type: "Featured",
    description:
      "Workspace for teams with live boards, activity streams, role-based access, and polished productivity interactions.",
    stack: ["Next.js", "Sockets", "Tailwind", "Prisma", "Vercel"],
    visual: "grid",
  },
  {
    title: "Developer Analytics Dashboard",
    type: "Product",
    description:
      "A high-density dashboard for tracking engineering metrics, deployments, issues, and performance signals.",
    stack: ["React", "Charts", "REST", "Firebase"],
    visual: "bars",
  },
];

const experience = [
  {
    role: "Software Developer Intern",
    company: "Product Engineering Team",
    period: "2025",
    text: "Built responsive interfaces, API integrations, and internal tooling with a strong focus on clean delivery.",
  },
  {
    role: "Full Stack Developer",
    company: "Independent Projects",
    period: "2024 - Present",
    text: "Designed and shipped portfolio-grade apps covering frontend systems, backend APIs, databases, and deployments.",
  },
  {
    role: "AI Application Builder",
    company: "Research & Prototypes",
    period: "2024 - Present",
    text: "Created practical AI workflows for automation, content generation, and intelligent product experiences.",
  },
];

const education = [
  { title: "Computer Science Foundation", detail: "Algorithms, databases, operating systems, web engineering" },
  { title: "Applied Product Building", detail: "UI engineering, backend systems, cloud deployment, AI integrations" },
  { title: "Continuous Learning", detail: "Modern frameworks, developer tools, system design, polished UX" },
];

const achievements = [
  "Completed professional internship work with real engineering workflows.",
  "Built multiple full stack applications from idea to deployed product.",
  "Created certificate-ready project showcases with clean UX and technical depth.",
  "Practiced competitive problem solving and software fundamentals.",
];

function App() {
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);
  const { scrollYProgress } = useScroll();
  const progressScale = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, -60]);

  useEffect(() => {
    const loadingTimer = window.setTimeout(() => setLoading(false), 1450);
    const titleTimer = window.setInterval(() => {
      setTitleIndex((current) => (current + 1) % titles.length);
    }, 2200);

    return () => {
      window.clearTimeout(loadingTimer);
      window.clearInterval(titleTimer);
    };
  }, []);

  const particles = useMemo(
    () =>
      Array.from({ length: 26 }, (_, index) => ({
        id: index,
        left: `${(index * 37) % 100}%`,
        top: `${(index * 53) % 100}%`,
        delay: (index % 9) * 0.35,
        size: 2 + (index % 4),
      })),
    []
  );

  return (
    <main className="min-h-screen overflow-hidden bg-ink text-pearl selection:bg-white selection:text-black">
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <motion.div className="scroll-progress" style={{ scaleX: progressScale }} />

      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(255,255,255,0.14),transparent_36%),linear-gradient(180deg,#050505,#000)]" />
        <div className="futuristic-grid absolute inset-0 opacity-35" />
        <div className="scanline absolute inset-0" />
        {particles.map((particle) => (
          <motion.span
            key={particle.id}
            className="particle"
            style={{ left: particle.left, top: particle.top, width: particle.size, height: particle.size }}
            animate={{ y: [-20, 18, -20], opacity: [0.25, 0.82, 0.25] }}
            transition={{ duration: 5.5 + particle.size, repeat: Infinity, delay: particle.delay }}
          />
        ))}
      </div>

      <Navigation menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <section id="home" className="relative flex min-h-screen items-center px-5 pb-20 pt-28 sm:px-8 lg:px-12">
        <motion.div style={{ y: heroY }} className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <Reveal>
              <span className="eyebrow">
                <Sparkles size={15} />
                Portfolio transmission 2030
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="mt-7 max-w-5xl font-display text-5xl font-semibold leading-[0.95] tracking-normal text-white sm:text-7xl lg:text-8xl">
                Yeeswanth P L
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="mt-6 flex min-h-14 items-center gap-3 text-xl text-chrome sm:text-3xl">
                <span className="text-white">I build as a</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={titles[titleIndex]}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.45 }}
                    className="glow-text font-display text-white"
                  >
                    {titles[titleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="mt-7 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
                A software developer crafting fast, intelligent, visually refined products across full stack systems,
                AI workflows, and modern interactive interfaces.
              </p>
            </Reveal>
            <Reveal delay={0.32}>
              <div className="mt-9 flex flex-wrap gap-4">
                <a className="premium-button" href="#projects">
                  View Projects <ArrowRight size={18} />
                </a>
                <a className="ghost-button" href="/Yeeswanth_PL_Resume.pdf" download>
                  <Download size={18} /> Download Resume
                </a>
                <a className="ghost-button" href="#contact">
                  <Mail size={18} /> Contact Me
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.18}>
            <div className="hero-orbit">
              <motion.div
                className="photo-shell"
                animate={{ rotate: [0, 1.6, -1.2, 0], y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Infinity }}
              >
                <div className="photo-placeholder">
                  <div className="portrait-ring" />
                  <div className="portrait-core">YPL</div>
                </div>
              </motion.div>
              <motion.div className="floating-chip left-0 top-8" animate={{ y: [0, -14, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                <Rocket size={17} /> Product velocity
              </motion.div>
              <motion.div className="floating-chip bottom-10 right-0" animate={{ y: [0, 14, 0] }} transition={{ duration: 4.7, repeat: Infinity }}>
                <Code2 size={17} /> Clean systems
              </motion.div>
            </div>
          </Reveal>
        </motion.div>
        <a href="#about" className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-zinc-500 md:block" aria-label="Scroll to about">
          <ArrowDown className="animate-bounce" />
        </a>
      </section>

      <Section id="about" eyebrow="About" title="A developer profile built for serious product work.">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal>
            <div className="glass-panel h-full p-7 sm:p-9">
              <p className="text-lg leading-8 text-zinc-300">
                I am Yeeswanth P L, a software developer focused on building products that feel precise, useful,
                and memorable. My work blends engineering fundamentals with modern UI craft, full stack execution,
                and a growing interest in AI-powered product experiences.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {stats.map((stat) => (
                  <div className="stat-card" key={stat.label}>
                    <Counter value={stat.value} />
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <div className="space-y-5">
            {journey.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.08}>
                <div className="timeline-card">
                  <span>{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="A high-performance technology constellation.">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.name} delay={index * 0.05}>
              <motion.article whileHover={{ y: -8, scale: 1.015 }} className="skill-card">
                <group.icon size={26} />
                <h3>{group.name}</h3>
                <div className="mt-6 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span className="tech-pill" key={skill}>
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Projects" title="Premium project showcases with product-grade finish.">
        <div className="grid gap-6 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={index * 0.08}>
              <motion.article whileHover={{ y: -10 }} className={`project-card ${index < 2 ? "lg:col-span-1 featured" : ""}`}>
                <ProjectVisual type={project.visual} />
                <div className="p-6">
                  <span className="project-type">{project.type}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span className="stack-badge" key={item}>
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 flex gap-3">
                    <a className="icon-link" href="https://github.com/" target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub`}>
                      <GitBranch size={17} /> GitHub
                    </a>
                    <a className="icon-link" href="#" aria-label={`${project.title} live demo`}>
                      <ExternalLink size={17} /> Demo
                    </a>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Experience" title="Professional progression with forward momentum.">
        <div className="relative mx-auto max-w-4xl">
          <div className="timeline-line" />
          {experience.map((item, index) => (
            <Reveal key={item.role} delay={index * 0.08}>
              <div className="experience-card">
                <div className="timeline-dot" />
                <span>{item.period}</span>
                <h3>{item.role}</h3>
                <strong>{item.company}</strong>
                <p>{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="education" eyebrow="Education" title="Academic journey shaped into practical engineering ability.">
        <div className="grid gap-5 md:grid-cols-3">
          {education.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.08}>
              <div className="glass-panel p-7">
                <GraduationCap className="mb-8 text-white" />
                <h3 className="font-display text-2xl text-white">{item.title}</h3>
                <p className="mt-4 leading-7 text-zinc-400">{item.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="achievements" eyebrow="Achievements" title="Signals of consistency, curiosity, and execution.">
        <div className="grid gap-5 lg:grid-cols-[0.78fr_1.22fr]">
          <Reveal>
            <div className="glass-panel p-8">
              <Award size={34} />
              <h3 className="mt-8 font-display text-4xl text-white">Certificates, internships, and shipped work.</h3>
              <p className="mt-5 leading-8 text-zinc-400">
                A compact record of practical learning, project completion, and proof-driven development.
              </p>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {achievements.map((achievement, index) => (
              <Reveal key={achievement} delay={index * 0.06}>
                <div className="achievement-card">
                  <span>0{index + 1}</span>
                  <p>{achievement}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Let us build something sharp, fast, and valuable.">
        <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <div className="glass-panel space-y-4 p-7">
              {[
                ["Email", "yeeswanth@example.com"],
                ["LinkedIn", "linkedin.com/in/yeeswanth"],
                ["GitHub", "github.com/yeeswanth"],
              ].map(([label, value]) => (
                <a className="contact-card" href={label === "Email" ? "mailto:yeeswanth@example.com" : "#"} key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </a>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <form className="glass-panel grid gap-4 p-7" onSubmit={(event: FormEvent<HTMLFormElement>) => event.preventDefault()}>
              <input aria-label="Name" placeholder="Name" />
              <input aria-label="Email" type="email" placeholder="Email" />
              <textarea aria-label="Message" placeholder="Message" rows={6} />
              <button className="premium-button justify-center" type="submit">
                Send Message <Send size={18} />
              </button>
            </form>
          </Reveal>
        </div>
      </Section>

      <footer className="border-t border-white/10 px-5 py-10 text-center text-sm text-zinc-500">
        Built for Yeeswanth P L with React, TypeScript, Tailwind CSS, and Framer Motion.
      </footer>
    </main>
  );
}

function Navigation({ menuOpen, setMenuOpen }: { menuOpen: boolean; setMenuOpen: (open: boolean) => void }) {
  return (
    <header className="fixed left-0 right-0 top-0 z-40 px-4 py-4">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/45 px-4 py-3 shadow-inner-glow backdrop-blur-2xl">
        <a href="#home" className="font-display text-lg font-semibold text-white">
          YPL
        </a>
        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a className="nav-link" href={`#${item.toLowerCase()}`} key={item}>
              {item}
            </a>
          ))}
        </div>
        <button className="nav-toggle md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X size={19} /> : <Menu size={19} />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="mx-auto mt-3 grid max-w-7xl gap-2 rounded-3xl border border-white/10 bg-black/80 p-4 backdrop-blur-xl md:hidden"
          >
            {navItems.map((item) => (
              <a className="nav-link" href={`#${item.toLowerCase()}`} key={item} onClick={() => setMenuOpen(false)}>
                {item}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Section({ id, eyebrow, title, children }: { id: string; eyebrow: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="relative px-5 py-24 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
          <h2 className="mb-12 mt-5 max-w-4xl font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
            {title}
          </h2>
        </Reveal>
        {children}
      </div>
    </section>
  );
}

function Reveal({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  return (
    <motion.div
      initial={{ y: 28, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Loader() {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7 }}
      className="fixed inset-0 z-50 grid place-items-center bg-black"
    >
      <div className="text-center">
        <motion.div
          className="mx-auto h-20 w-20 rounded-full border border-white/15 border-t-white"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
        />
        <p className="mt-6 font-display text-sm uppercase tracking-[0.4em] text-zinc-400">Initializing YPL</p>
      </div>
    </motion.div>
  );
}

function Counter({ value }: { value: string }) {
  return <strong>{value}</strong>;
}

function ProjectVisual({ type }: { type: string }) {
  return (
    <div className={`project-visual ${type}`}>
      <div className="visual-grid" />
      <div className="visual-node node-a" />
      <div className="visual-node node-b" />
      <div className="visual-node node-c" />
      <div className="visual-line" />
    </div>
  );
}

export default App;
