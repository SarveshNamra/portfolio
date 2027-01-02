import React, { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, Phone,
  Sun, Moon, Menu, X, Code2, Database, BrainCircuit, Layers3, Terminal,
  ExternalLink, Sparkles, Check, MapPin, Download, MoveUpRight
} from "lucide-react";
import { contact } from "./contact";
import neurogenaiScreenshot from "./assets/neurogenai.png";
import codebuddyScreenshot from "./assets/codebuddy.png";
import profilePhoto from "./assets/photo.jpeg";
import "./styles.css";

const projects = [
  {
    number: "01",
    name: "NeuroGenAI",
    type: "AI · Healthcare · Full-stack",
    description: "A browser-based brain MRI analysis platform that brings secure scan uploads, AI-assisted classification and clinical report generation into one workflow.",
    stack: ["React", "Node.js", "Python", "FastAPI", "PostgreSQL", "Prisma", "VGG16"],
    accent: "violet",
    visual: "neuro",
    screenshot: neurogenaiScreenshot,
    github: "https://github.com/SarveshNamra/TumorDection",
    note: "VGG16-based four-class classification · 96.5% test accuracy"
  },
  {
    number: "02",
    name: "CodeBuddy",
    type: "Developer tools · Full-stack",
    description: "A coding-practice platform inspired by online judges, with problem workflows and multi-language code execution through Judge0.",
    stack: ["React", "Node.js", "Express", "PostgreSQL", "Prisma", "Judge0"],
    accent: "orange",
    visual: "code",
    screenshot: codebuddyScreenshot,
    github: "https://github.com/SarveshNamra/Cohort_webDev_ChaiCode/tree/main/13_leetCode",
    note: "Python · Java · JavaScript via Judge0 CE"
  },
  {
    number: "03",
    name: "Multi-Store Order Management",
    type: "Real-time systems · Full-stack",
    description: "A multi-store ordering system with store-scoped real-time updates, structured order workflows and a modern dashboard experience.",
    stack: ["Next.js", "Node.js", "Express", "PostgreSQL", "Prisma", "Socket.IO", "Zustand"],
    accent: "green",
    visual: "orders",
    github: "https://github.com/SarveshNamra/Multi-Store-Order-Management-System",
    note: "Real-time order status updates"
  }
];

const skillGroups = [
  { title: "Frontend", icon: Code2, items: ["React.js", "Next.js", "JavaScript", "HTML & CSS", "Tailwind CSS"] },
  { title: "Backend", icon: Terminal, items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication", "Socket.IO"] },
  { title: "Data & ORM", icon: Database, items: ["PostgreSQL", "MongoDB", "Prisma ORM", "SQL"] },
  { title: "Tools & AI", icon: BrainCircuit, items: ["Git & GitHub", "Docker", "AWS fundamentals", "FastAPI", "Google Gemini API"] }
];

function getResumeDownloadUrl(url) {
  const driveFileId = url?.match(/drive\.google\.com\/file\/d\/([^/]+)/)?.[1];
  return driveFileId
    ? `https://drive.usercontent.google.com/download?id=${driveFileId}&export=download&confirm=t`
    : url;
}

function App() {
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("portfolio-theme");
    return saved || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [photoOpen, setPhotoOpen] = useState(false);
  const photoCloseRef = useRef(null);
  const photoTriggerRef = useRef(null);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const sections = ["home", "about", "work", "skills", "experience", "contact"];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!photoOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    photoCloseRef.current?.focus();
    const handleEscape = event => {
      if (event.key === "Escape") setPhotoOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
      photoTriggerRef.current?.focus();
    };
  }, [photoOpen]);

  const toggleTheme = () => setTheme(t => t === "light" ? "dark" : "light");
  const closeMenu = () => setMenuOpen(false);
  const emailHref = contact.email ? `mailto:${contact.email}` : null;
  const phoneHref = contact.phone ? `tel:${contact.phone.replace(/[^\d+]/g, "")}` : null;
  const resumeDownloadUrl = getResumeDownloadUrl(contact.resume);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="grain" aria-hidden="true" />
      <header className="site-header">
        <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Sarvesh Namra home">
          <span className="wordmark-mark">S<span>.</span></span>
          <span className="wordmark-name">SARVESH NAMRA</span>
        </a>
        <nav className={`nav-links ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {[["about","About"],["work","Selected work"],["skills","Skills"],["experience","Experience"],["contact","Contact"]].map(([id,label]) =>
            <a key={id} className={active === id ? "active" : ""} href={`#${id}`} onClick={closeMenu}>{label}</a>
          )}
          <a className="nav-mobile-cta" href="#contact" onClick={closeMenu}>Let's talk <ArrowUpRight size={14}/></a>
        </nav>
        <div className="header-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}>
            {theme === "light" ? <Moon size={17}/> : <Sun size={17}/>}
          </button>
          <a className="header-cta" href="#contact">Let's talk <ArrowUpRight size={15}/></a>
          <button className="menu-toggle" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
            {menuOpen ? <X size={21}/> : <Menu size={21}/>}
          </button>
        </div>
      </header>

      <main id="main-content">
        <section className="hero section-shell" id="home">
          <div className="hero-topline">
            <span className="eyebrow"><span className="status-dot"/> AVAILABLE FOR SOFTWARE DEVELOPMENT OPPORTUNITIES</span>
            <span className="hero-index">PORTFOLIO / 2026</span>
          </div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker">HELLO, I'M SARVESH —</p>
              <h1>Building digital<br/><em>things that</em><br/>work beautifully<span className="period">.</span></h1>
              <div className="hero-bottom">
                <p className="hero-description">Full-stack software developer focused on thoughtful interfaces, dependable backend systems, and products that solve real problems.</p>
                <div className="hero-actions">
                  <a className="button button-primary" href="#work">Explore my work <ArrowDownRight size={17}/></a>
                  {emailHref && <a className="button button-secondary" href={emailHref}>Get in touch <ArrowUpRight size={16}/></a>}
                </div>
              </div>
            </div>
            <div className="hero-art" aria-label="Abstract geometric illustration representing connected software systems">
              <div className="art-label art-label-top">DESIGN × ENGINEERING</div>
              <button ref={photoTriggerRef} type="button" className="hero-photo-frame" onClick={() => setPhotoOpen(true)} aria-label="Enlarge photo of Sarvesh Namra" aria-haspopup="dialog">
                <img src={profilePhoto} alt="Sarvesh Namra" />
                <span>THE BUILDER / SN</span>
              </button>
              <div className="orbit orbit-one"/>
              <div className="orbit orbit-two"/>
              <div className="orbit orbit-three"/>
              <div className="art-core"><span>SN</span><i/></div>
              <div className="art-node node-a"><Code2 size={18}/></div>
              <div className="art-node node-b"><Database size={18}/></div>
              <div className="art-node node-c"><BrainCircuit size={18}/></div>
              <div className="art-node node-d"><Layers3 size={18}/></div>
              <div className="art-cross cross-a">+</div><div className="art-cross cross-b">+</div>
              <div className="art-label art-label-bottom">SYSTEMS IN MOTION / 01</div>
            </div>
          </div>
          <div className="hero-meta">
            <div><span className="meta-label">BASED IN</span><span><MapPin size={13}/> {contact.location}</span></div>
            <div><span className="meta-label">FOCUS</span><span>Full-stack development</span></div>
            <a href="#about" className="scroll-cue">SCROLL TO EXPLORE <ArrowDown size={14}/></a>
          </div>
        </section>

        <section className="intro-band">
          <div className="section-shell intro-inner">
            <span className="eyebrow">01 / A LITTLE ABOUT ME</span>
            <p>I enjoy turning complex requirements into <span>clear, useful software</span> — from the first interface sketch to the API and database behind it.</p>
            <a href="#about" className="text-link">More about me <ArrowUpRight size={15}/></a>
          </div>
        </section>

        <section className="about section-shell section-pad" id="about">
          <div className="section-heading">
            <span className="eyebrow">02 / BACKGROUND</span>
            <span className="section-note">THE PERSON BEHIND THE BUILDS</span>
          </div>
          <div className="about-grid">
            <h2>Curious by nature.<br/><em>Developer</em> by craft.</h2>
            <div className="about-copy">
              <p className="lead">I'm an Information Technology graduate from P.E.S.'s Modern College of Engineering, Pune. I like understanding how products work end to end — and making each layer feel intentional.</p>
              <p>My work spans responsive frontend experiences, API-driven backend services, relational data modelling and AI-powered application workflows. I value readable code, practical problem-solving and continuous learning.</p>
              <div className="about-facts">
                <div><strong>7.85</strong><span>CGPA</span></div>
                <div><strong>2026</strong><span>GRADUATE</span></div>
                <div><strong>3</strong><span>FEATURED BUILDS</span></div>
              </div>
              <a className="text-link" href="#experience">View experience <ArrowUpRight size={15}/></a>
            </div>
          </div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="section-shell">
            <div className="section-heading">
              <span className="eyebrow">03 / SELECTED WORK</span>
              <span className="section-note">A FEW THINGS I'VE HELPED BRING TO LIFE</span>
            </div>
            <div className="work-title-row">
              <h2>Projects with<br/><em>purpose.</em></h2>
              <p>Different problems, shared approach: understand the need, design the flow, build the system.</p>
            </div>
            <div className="project-list">
              {projects.map((project, i) => <ProjectCard project={project} key={project.number} index={i}/>)}
            </div>
          </div>
        </section>

        <section className="skills section-shell section-pad" id="skills">
          <div className="section-heading">
            <span className="eyebrow">04 / TOOLKIT</span>
            <span className="section-note">TECHNOLOGIES I WORK WITH</span>
          </div>
          <div className="skills-layout">
            <div><h2>The right tool<br/>for the <em>job.</em></h2><p className="skills-intro">A practical toolkit for building across the stack. I keep learning, and choose technology based on the problem rather than the trend.</p></div>
            <div className="skill-groups">
              {skillGroups.map(({title,icon:Icon,items},i) => <div className="skill-group" key={title}>
                <div className="skill-group-head"><span className="skill-icon"><Icon size={17}/></span><span>{title}</span><small>0{i+1}</small></div>
                <div className="skill-pills">{items.map(item=><span key={item}>{item}</span>)}</div>
              </div>)}
            </div>
          </div>
        </section>

        <section className="experience-section section-pad" id="experience">
          <div className="section-shell">
            <div className="section-heading">
              <span className="eyebrow">05 / EXPERIENCE & EDUCATION</span>
              <span className="section-note">WHERE I'VE BEEN LEARNING</span>
            </div>
            <div className="timeline">
              <div className="timeline-item">
                <div className="timeline-date">AUG — NOV 2026</div>
                <div className="timeline-marker"><span/></div>
                <div className="timeline-content">
                  <span className="timeline-type">INTERNSHIP</span>
                  <h3>Software Developer Intern</h3>
                  <p className="timeline-org">Aurenyx Pharmatech Pvt. Ltd.</p>
                  <p>Contributed to software development and debugging, carried out hands-on manual testing, investigated issues and collaborated with QA testers and senior team members to move assigned work forward.</p>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-date">2022 — 2026</div>
                <div className="timeline-marker"><span/></div>
                <div className="timeline-content">
                  <span className="timeline-type">EDUCATION</span>
                  <h3>Bachelor of Engineering — Information Technology</h3>
                  <p className="timeline-org">P.E.S.'s Modern College of Engineering, Pune · SPPU</p>
                  <p>Graduated in 2026 with a CGPA of 7.85.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="section-shell">
            <div className="contact-topline"><span className="eyebrow">06 / NEXT STEP</span><span className="section-note">GOOD WORK STARTS WITH A CONVERSATION</span></div>
            <div className="contact-grid">
              <div><h2>Have a good<br/><em>problem to solve?</em></h2><p className="contact-sub">I'm open to software development opportunities and conversations about building useful products.</p></div>
              <div className="contact-card">
                <span className="contact-card-label">GET IN TOUCH</span>
                {emailHref ? <a href={emailHref}><Mail size={17}/> {contact.email}<ArrowUpRight size={15}/></a> : <div className="contact-pending"><Mail size={17}/> Email address to be added</div>}
                {phoneHref ? <a href={phoneHref}><Phone size={17}/> {contact.phone}<ArrowUpRight size={15}/></a> : <div className="contact-pending"><Phone size={17}/> Phone number to be added</div>}
                <a href={contact.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> LinkedIn <ArrowUpRight size={15}/></a>
                <a href={contact.github} target="_blank" rel="noreferrer"><Github size={17}/> GitHub <ArrowUpRight size={15}/></a>
                {contact.resume && <a href={resumeDownloadUrl} download="Sarvesh_Namra_Resume.pdf" aria-label="Download Sarvesh Namra resume"><Download size={17}/> Download resume <ArrowUpRight size={15}/></a>}
              </div>
            </div>
            <div className="contact-availability"><span className="status-dot"/> OPEN TO OPPORTUNITIES <span className="availability-line"/></div>
          </div>
        </section>
      </main>

      <AnimatePresence>
        {photoOpen && <ProfilePhotoModal closeRef={photoCloseRef} onClose={() => setPhotoOpen(false)} />}
      </AnimatePresence>

      <footer className="site-footer section-shell">
        <a className="wordmark" href="#home"><span className="wordmark-mark">S<span>.</span></span><span className="wordmark-name">SARVESH NAMRA</span></a>
        <span className="footer-copy">DESIGNED WITH INTENTION · BUILT WITH CURIOSITY</span>
        <a className="back-top" href="#home">BACK TO TOP <ArrowUpRight size={14}/></a>
        <span className="copyright">© {new Date().getFullYear()} SARVESH NAMRA</span>
      </footer>
    </>
  );
}

function ProfilePhotoModal({ closeRef, onClose }) {
  const reduceMotion = useReducedMotion();
  const motionTransition = reduceMotion ? { duration: 0 } : { duration: 0.28, ease: "easeOut" };
  return (
    <motion.div className="photo-modal" role="dialog" aria-modal="true" aria-label="Enlarged profile photo" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={motionTransition} onClick={onClose}>
      <motion.div className="photo-modal-content" initial={{ scale: reduceMotion ? 1 : 0.88, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: reduceMotion ? 1 : 0.88, opacity: 0 }} transition={motionTransition} onClick={event => event.stopPropagation()}>
        <button ref={closeRef} type="button" className="photo-modal-close" onClick={onClose} aria-label="Close enlarged photo">×</button>
        <img src={profilePhoto} alt="Sarvesh Namra" />
      </motion.div>
    </motion.div>
  );
}

function ProjectCard({ project, index }) {
  const VisualIcon = project.visual === "neuro" ? BrainCircuit : project.visual === "code" ? Terminal : Layers3;
  return (
    <motion.article className={`project-card ${project.accent}`} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:0.15}} transition={{duration:0.55,delay:index*0.08}}>
      <div className="project-main">
        <div className="project-info">
          <div className="project-meta"><span>{project.number} / 03</span><span>{project.type}</span></div>
          <h3>{project.name}</h3>
          <p>{project.description}</p>
          <div className="project-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div>
          <div className="project-bottom"><span className="project-note"><Check size={14}/>{project.note}</span>
            {project.github ? <a href={project.github} target="_blank" rel="noreferrer" className="project-link">View repository <ArrowUpRight size={16}/></a> : <span className="project-private">Repository link to be added</span>}
          </div>
        </div>
          <div className={`project-visual ${project.visual}`}>
            {project.screenshot ? <img className="project-screenshot" src={project.screenshot} alt={`${project.name} interface screenshot`} /> : <div className="visual-window">
            <div className="window-bar"><span/><span/><span/><i>{project.visual === "neuro" ? "neurogen.ai" : project.visual === "code" ? "codebuddy.dev" : "store / dashboard"}</i></div>
            {project.visual === "neuro" && <div className="neuro-ui"><div className="scan-frame"><div className="scan-ring"/><div className="scan-cross">+</div><span>MRI / SCAN 04</span></div><div className="scan-data"><small>ANALYSIS STATUS</small><b>Complete</b><div className="data-line"/><small>MODEL OUTPUT</small><strong>Classification ready</strong><div className="data-line short"/><div className="data-line"/></div></div>}
            {project.visual === "code" && <div className="code-ui"><div className="code-side"><i/><i/><i/><i/></div><div className="code-content"><small>main.py</small><p><b>01</b> <em>def</em> <strong>solve</strong>(nums):</p><p><b>02</b> &nbsp; total = <em>0</em></p><p><b>03</b> &nbsp; <em>for</em> n <em>in</em> nums:</p><p><b>04</b> &nbsp;&nbsp; total += n</p><p><b>05</b> &nbsp; <em>return</em> total</p><div className="terminal-output"><span>✓</span> All test cases passed</div></div></div>}
            {project.visual === "orders" && <div className="orders-ui"><div className="orders-head"><b>Orders overview</b><span>•••</span></div><div className="orders-stats"><div><small>Today</small><b>128</b></div><div><small>In progress</small><b>24</b></div></div><div className="order-row"><i/><span>Order #1048</span><small>Preparing</small></div><div className="order-row"><i/><span>Order #1047</span><small>Placed</small></div><div className="order-row"><i/><span>Order #1046</span><small>Completed</small></div></div>}
            </div>}
          <div className="visual-caption"><VisualIcon size={14}/><span>PRODUCT INTERFACE / CONCEPTUAL PREVIEW</span></div>
        </div>
      </div>
    </motion.article>
  );
}

createRoot(document.getElementById("root")).render(<App />);
