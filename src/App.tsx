import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Check,
  Code2, Download, Github, GraduationCap, Mail, Menu, Moon, Sun,
  X, Linkedin, Layers3, Terminal, ExternalLink
} from "lucide-react";
import { certifications, education, experience, profile, projects, skills } from "./data/portfolio";
import SectionTitle from "./components/SectionTitle";

type Theme = "dark" | "light";

export default function App() {
  const [theme, setTheme] = useState<Theme>(() =>
    (localStorage.getItem("portfolio-theme") as Theme) || "dark"
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const categories = ["All", ...Array.from(new Set(projects.map((p) => p.category)))];
  const visibleProjects = useMemo(
    () => filter === "All" ? projects : projects.filter((p) => p.category === filter),
    [filter]
  );

  const nav = [
    ["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"],
    ["Education", "#education"], ["Contact", "#contact"]
  ];

  return <div className="app-shell">
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Manimaran K home"><span className="brand-mark">MK</span><span>Manimaran<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
        {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <div className="header-actions">
        <button className="icon-button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
          {theme === "dark" ? <Sun size={18}/> : <Moon size={18}/>}
        </button>
        <a className="button button-small button-outline header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
        <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
      </div>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span className="pulse"/> Open to software opportunities</div>
          <p className="hero-kicker">HELLO, I'M</p>
          <h1>{profile.name}<span className="accent">.</span><br/><span className="hero-role">Java Full-Stack Developer</span></h1>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore projects <ArrowRight size={17}/></a>
            <a className="button button-ghost" href={profile.resume} target="_blank" rel="noreferrer"><Download size={16}/> Resume</a>
          </div>
          <div className="social-row">
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn</a>
            <a href={`mailto:${profile.email}`}><Mail size={17}/> Email</a>
          </div>
        </div>
        <div className="hero-visual" aria-label="Developer code illustration">
          <div className="visual-glow"/>
          <div className="code-window">
            <div className="window-bar"><span/><span/><span/><small>developer.java</small></div>
            <div className="code-content">
              <div className="code-line"><i>01</i><b className="code-purple">public class</b> <b className="code-yellow">Developer</b> {"{"}</div>
              <div className="code-line"><i>02</i>  <b className="code-purple">String</b> name = <b className="code-green">"Manimaran"</b>;</div>
              <div className="code-line"><i>03</i>  <b className="code-purple">String</b> focus = <b className="code-green">"Full Stack"</b>;</div>
              <div className="code-line"><i>04</i>  <b className="code-purple">boolean</b> learning = <b className="code-orange">true</b>;</div>
              <div className="code-line"><i>05</i>  <b className="code-purple">void</b> build() {"{"}</div>
              <div className="code-line"><i>06</i>    create();</div>
              <div className="code-line"><i>07</i>    improve();</div>
              <div className="code-line"><i>08</i>  {"}"}</div>
              <div className="code-line"><i>09</i>{"}"}</div>
            </div>
            <div className="code-status"><span><span className="status-dot"/> Available for opportunities</span><span>Java · React</span></div>
          </div>
          <div className="floating-chip chip-one"><Code2 size={16}/> Java Full Stack</div>
          <div className="floating-chip chip-two"><Layers3 size={16}/> Building & learning</div>
        </div>
        <a className="scroll-cue" href="#about"><ArrowDown size={15}/> Scroll to explore</a>
      </section>

      <section className="section-wrap content-section" id="about">
        <SectionTitle eyebrow="01 / ABOUT ME" title="A little about my journey" description="A curious developer focused on learning, building, and solving practical problems with software."/>
        <div className="about-grid">
          <div className="about-card about-main">
            <span className="card-icon"><Terminal size={21}/></span>
            <h3>Turning ideas into working software.</h3>
            <p>I’m {profile.name}, an MCA student pursuing a path in Java Full-Stack Development. I’m interested in building reliable backend services, useful web experiences, and applications that solve real problems.</p>
            <p>This portfolio is a growing record of my projects, technical learning, and development journey. I’m keen to connect with teams offering software development roles and internships.</p>
          </div>
          <div className="about-card focus-card">
            <span className="card-icon"><BriefcaseBusiness size={21}/></span>
            <h3>Current focus</h3>
            <ul className="check-list">
              <li><Check size={16}/> Java application development</li>
              <li><Check size={16}/> Full-stack web applications</li>
              <li><Check size={16}/> REST API development</li>
              <li><Check size={16}/> Database design and SQL</li>
              <li><Check size={16}/> Software engineering practices</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-wrap content-section" id="skills">
        <SectionTitle eyebrow="02 / TOOLKIT" title="Technologies & skills" description="A snapshot of the technologies I work with and continue to develop."/>
        <div className="skills-grid">
          {skills.map((group) => <article className="skill-card" key={group.group}>
            <div className="skill-card-head"><Code2 size={19}/><h3>{group.group}</h3></div>
            <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
          </article>)}
        </div>
        <p className="fine-print">Edit <code>src/data/portfolio.ts</code> to keep this list accurate to your current skill level.</p>
      </section>

      <section className="section-wrap content-section" id="projects">
        <SectionTitle eyebrow="03 / SELECTED WORK" title="Projects that show what I can do" description="Replace the starter entries with your own completed projects, repository links, and live demos."/>
        <div className="filter-row">{categories.map((category) => <button key={category} className={filter === category ? "filter active" : "filter"} onClick={() => setFilter(category)}>{category}</button>)}</div>
        <div className="project-grid">
          {visibleProjects.map((project, index) => <article className="project-card" key={project.name}>
            <div className={`project-art art-${index % 3}`}>
              <span className="project-number">0{index + 1}</span>
              <div className="project-art-icon">{index % 3 === 0 ? <Layers3 size={42}/> : index % 3 === 1 ? <Terminal size={42}/> : <Code2 size={42}/>}</div>
              <span className="project-art-label">{project.category}</span>
            </div>
            <div className="project-body">
              <div className="project-title-row"><h3>{project.name}</h3><span className="project-status">{project.status}</span></div>
              <p>{project.description}</p>
              <div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer"><Github size={16}/> Source <ArrowUpRight size={14}/></a>
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={15}/> Live demo</a>}
              </div>
            </div>
          </article>)}
        </div>
      </section>

      <section className="section-wrap content-section" id="education">
        <SectionTitle eyebrow="04 / BACKGROUND" title="Education & experience" description="Academic foundations and practical development experience."/>
        <div className="timeline-grid">
          <div><h3 className="timeline-heading"><GraduationCap size={20}/> Education</h3>
            {education.map((item) => <article className="timeline-item" key={item.qualification}><span className="timeline-dot"/><span className="timeline-period">{item.period}</span><h4>{item.qualification}</h4><p className="timeline-org">{item.institution}</p><p>{item.detail}</p></article>)}
          </div>
          <div><h3 className="timeline-heading"><BriefcaseBusiness size={19}/> Experience</h3>
            {experience.map((item) => <article className="timeline-item" key={item.title}><span className="timeline-dot"/><span className="timeline-period">{item.period}</span><h4>{item.title}</h4><p className="timeline-org">{item.organization}</p><p>{item.detail}</p></article>)}
            {certifications.length > 0 && <div className="cert-list"><h4>Certifications</h4>{certifications.map((c, i) => <p key={i}>{c}</p>)}</div>}
          </div>
        </div>
      </section>

      <section className="section-wrap contact-section" id="contact">
        <div className="contact-panel">
          <div><span className="eyebrow">05 / LET'S CONNECT</span><h2>Have an opportunity<br/>or a project in mind?</h2><p>I’m open to discussing Java Full-Stack roles, software development internships, and opportunities to learn and contribute.</p></div>
          <div className="contact-actions">
            <a className="button button-primary" href={`mailto:${profile.email}?subject=${encodeURIComponent("Opportunity for Manimaran K.")}`}>Contact me <ArrowUpRight size={17}/></a>
            <a className="contact-link" href={profile.github} target="_blank" rel="noreferrer"><Github size={17}/> github.com/aimzbrutalz</a>
            <a className="contact-link" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn profile</a>
            <span className="contact-link"><Mail size={17}/> {profile.email}</span>
          </div>
        </div>
      </section>
    </main>

    <footer className="site-footer section-wrap">
      <a className="brand" href="#home"><span className="brand-mark">MK</span><span>Manimaran<span className="brand-dot">.</span></span></a>
      <span>Designed & built with purpose. © {new Date().getFullYear()} Manimaran K.</span>
      <a className="back-top" href="#home">Back to top ↑</a>
    </footer>
  </div>;
}