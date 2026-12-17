import { useEffect, useRef, useState } from "react";
import {
  Routes,
  Route,
  NavLink,
  Link,
  useLocation
} from "react-router-dom";

import { AnimatePresence, motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  ShieldCheck,
  Code2,
  Sparkles,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  Target,
  Lightbulb,
  Rocket,
  Phone,
  Clock,
  Check,
  ChevronDown,
  ExternalLink,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Activity,
  Wrench,
  ShieldAlert
} from "lucide-react";

import {
  TensorixLogo,
  ThemeToggle,
  PartnerLogoBadge,
  InstantAssistant
} from "./components/BrandElements.jsx";

import {
  SectorOrbitRing,
  TetherSwimlaneFlow,
  ServicesHeroVisual,
  TehterHeroVisual,
  ContactHeroVisual
} from "./components/PageVisuals.jsx";

import {
  sectorServices,
  comparisonRows,
  clientFaqs,
  tetherScenarios,
  coPartners,
  homeTimelineSteps,
  contactTimelineSteps
} from "./data/siteData.jsx";

/* ==============================
   SOCIAL BRAND ICONS
================================ */

function LinkedinIcon({ size = 24 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon({ size = 24 }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

/* ==============================
   ANIMATION SETTINGS
================================ */

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut"
    }
  }
};

const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

function Reveal({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
}

/* ==============================
   NAVBAR
================================ */

const navItems = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "TEHTER", path: "/tehter" },
  { name: "Contact", path: "/contact" }
];

function Navbar({ theme, onChangeTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
          <TensorixLogo size="md" />
        </Link>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                isActive ? "nav-link active" : "nav-link"
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="nav-right">
          <ThemeToggle theme={theme} onChangeTheme={onChangeTheme} />

          <Link to="/contact" className="nav-cta">
            Let's Talk <ArrowUpRight size={16} />
          </Link>

          <button
            className="menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

/* ==============================
   COMMON COMPONENTS
================================ */

function SectionHeading({
  label,
  title,
  description,
  center = false
}) {
  return (
    <div className={`section-heading ${center ? "center" : ""}`}>
      <span className="section-label">{label}</span>
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className="section-description">{description}</p>
      )}
    </div>
  );
}

function SectorCard({ sector }) {
  const [imgSrc, setImgSrc] = useState(sector.image);
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      variants={fadeUp}
      className={`sector-card ${sector.color} ${expanded ? "is-revealed" : ""}`}
      onClick={() => setExpanded((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setExpanded((prev) => !prev);
        }
      }}
      tabIndex={0}
      aria-label={`${sector.agentTitle} — hover or click to reveal details`}
    >
      <div className="sector-media">
        <img
          src={imgSrc}
          alt={sector.agentTitle}
          loading="lazy"
          onError={() => {
            if (imgSrc !== sector.fallbackImage) {
              setImgSrc(sector.fallbackImage);
            }
          }}
        />
        <div className="sector-media-scrim" />

        <div className="sector-top-bar">
          <span className="sector-pill">
            {sector.icon}
            <span>{sector.shortTag}</span>
          </span>
          <span className="sector-index">{sector.number}</span>
        </div>

        <div className="sector-base-title">
          <h3>{sector.title}</h3>
          <span className="sector-metric-badge">{sector.metric}</span>
        </div>
      </div>

      <div className="sector-slide-panel">
        <div className="sector-slide-head">
          <span className="sector-icon-mini">{sector.icon}</span>
          <div>
            <small>AI AGENT SECTOR {sector.number}</small>
            <h4>{sector.agentTitle}</h4>
          </div>
        </div>

        <p>{sector.description}</p>

        <ul className="sector-cap-list">
          {sector.capabilities.map((cap) => (
            <li key={cap}>
              <CheckCircle2 size={15} />
              <span>{cap}</span>
            </li>
          ))}
        </ul>

        <Link
          to="/services"
          className="card-link"
          onClick={(e) => e.stopPropagation()}
        >
          Explore AI Agent <ArrowUpRight size={17} />
        </Link>
      </div>
    </motion.article>
  );
}

function CTA({ title, text }) {
  return (
    <section className="cta-section">
      <div className="container">
        <div className="cta-box">
          <div className="cta-orb orb-one" />
          <div className="cta-orb orb-two" />

          <span className="section-label">LET'S BUILD THE FUTURE</span>

          <h2>
            {title || "Ready to deploy autonomous AI Agents across your operations?"}
          </h2>

          <p>
            {text ||
              "Connect your workflows to TensorixAI Core and TEHTER to automate decisions, eliminate defects, and scale efficiency."}
          </p>

          <Link to="/contact" className="btn-primary">
            Start a Conversation <ArrowRight size={17} />
          </Link>
        </div>
      </div>
    </section>
  );
}

function PageHero({ label, title, text, visual }) {
  return (
    <section className="page-hero">
      <div className="page-hero-glow" />

      <div className="container page-hero-layout">
        <div className="page-hero-content">
          <Reveal>
            <span className="section-label">{label}</span>
            <h1>{title}</h1>
            <p>{text}</p>
          </Reveal>
        </div>

        {visual && (
          <Reveal className="page-hero-visual-col">
            {visual}
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ==============================
   COMPANY VIDEO SHOWCASE
================================ */

function CompanyVideoShowcase() {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);

  function togglePlay() {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.play();
      setPlaying(true);
    } else {
      vid.pause();
      setPlaying(false);
    }
  }

  function toggleMute() {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = !vid.muted;
    setMuted(vid.muted);
  }

  return (
    <section className="video-section section-padding">
      <div className="container video-layout">
        <Reveal className="video-copy">
          <span className="section-label">INSIDE TENSORIXAI</span>

          <h2 className="section-title">
            See how <span className="gradient-text">TensorixAI Agents</span>{" "}
            power real-world enterprise operations.
          </h2>

          <p className="section-description">
            From computer vision on manufacturing lines to autonomous grid and
            supply-chain coordination, watch how our centralized TensorixAI Core
            and TEHTER engine orchestrate real-time decisions.
          </p>

          <div className="video-metrics-row">
            <div className="video-stat-card">
              <strong>6 Sectors</strong>
              <span>Specialized AI Agents</span>
            </div>
            <div className="video-stat-card">
              <strong>&lt; 1.5s</strong>
              <span>Defect Detection Loop</span>
            </div>
            <div className="video-stat-card">
              <strong>24 / 7</strong>
              <span>Autonomous Monitoring</span>
            </div>
          </div>

          <div className="hero-actions">
            <Link to="/services" className="btn-primary">
              Explore TensorixAI Core <ArrowRight size={17} />
            </Link>
            <Link to="/tehter" className="btn-outline">
              View TEHTER Workflow <ArrowUpRight size={17} />
            </Link>
          </div>
        </Reveal>

        <Reveal className="video-stage">
          <div className="video-frame">
            <video
              ref={videoRef}
              autoPlay
              muted={muted}
              loop
              playsInline
              poster="https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&w=1400&q=85"
            >
              <source
                src="https://videos.pexels.com/video-files/3130186/3130186-hd_1920_1080_30fps.mp4"
                type="video/mp4"
              />
              <source
                src="https://assets.mixkit.co/videos/preview/mixkit-animation-of-a-futuristic-circuit-board-42956-large.mp4"
                type="video/mp4"
              />
              <source
                src="https://videos.pexels.com/video-files/5992517/5992517-hd_1920_1080_30fps.mp4"
                type="video/mp4"
              />
            </video>

            <div className="video-hud-top">
              <span className="video-live-pill">
                <span className="live-dot" /> TENSORIXAI STUDIO REEL
              </span>
            </div>

            <div className="video-hud-bottom">
              <div>
                <strong>Autonomous Agent &amp; Vision Pipeline</strong>
                <small>Hosur Engineering Lab · Real-Time Inference</small>
              </div>
              <div className="video-controls">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? "Pause video" : "Play video"}
                >
                  {playing ? <Pause size={16} /> : <Play size={16} />}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={muted ? "Unmute video" : "Mute video"}
                >
                  {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ==============================
   HOME PAGE
================================ */

function Home() {
  const [homeActiveSector, setHomeActiveSector] = useState(sectorServices[0].id);

  return (
    <>
      {/* HERO SECTION (WITH HD CIRCUIT PROCESSOR BACKGROUND IMAGE, NO SIDE ANIMATION) */}
      <section className="hero">
        <div className="hero-bg-photo" aria-hidden="true" />
        <div className="hero-bg-overlay" aria-hidden="true" />
        <div className="hero-grid" />

        <div className="container hero-layout hero-layout-single">
          <div className="hero-content">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="hero-badge"
            >
              <Sparkles size={15} />
              <span>ENTERPRISE AI AGENTS &amp; HYPER-AUTOMATION</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              Autonomous AI Agents
              <br />
              built for real-world
              <br />
              <span className="gradient-text">industry impact.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
            >
              TensorixAI engineers intelligent agents across Manufacturing,
              Supply Chain, Energy, Agriculture, Healthcare, and Financial
              Management—powered by centralized TensorixAI Core and TEHTER.
            </motion.p>

            <motion.div
              className="hero-actions"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35 }}
            >
              <Link to="/services" className="btn-primary">
                Explore AI Agent Sectors <ArrowRight size={17} />
              </Link>

              <Link to="/tehter" className="btn-outline">
                See TEHTER Workflow <ArrowUpRight size={17} />
              </Link>
            </motion.div>

            <div className="hero-highlights-row">
              <div className="hero-highlight-item">
                <span className="hh-icon"><CheckCircle2 size={18} /></span>
                <div>
                  <strong>End-to-End AI Agents</strong>
                  <small>Vision to Execution</small>
                </div>
              </div>
              <div className="hero-highlight-item">
                <span className="hh-icon"><Sparkles size={18} /></span>
                <div>
                  <strong>TensorixAI Core</strong>
                  <small>Centralized 6-Sector Hub</small>
                </div>
              </div>
              <div className="hero-highlight-item">
                <span className="hh-icon"><ShieldCheck size={18} /></span>
                <div>
                  <strong>TEHTER Self-Healing</strong>
                  <small>Hosur Engineering Lab</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="intro-section section-padding">
        <div className="container intro-grid">
          <Reveal>
            <span className="section-label">WHO WE ARE</span>
            <h2 className="section-title">
              AI Agents that do
              <span className="gradient-text"> more than analyze.</span> They
              execute with precision.
            </h2>
          </Reveal>

          <Reveal>
            <p className="section-description intro-text">
              Headquartered in Hosur, India, TensorixAI combines computer
              vision, predictive ML, and autonomous multi-agent workflows so
              critical industries run faster, cleaner, and defect-free.
            </p>
            <Link to="/about" className="text-link">
              Discover our story <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* 6 AI AGENT SECTOR SERVICES (SLIDE-UP REVEAL CARDS) */}
      <section className="services-section section-padding">
        <div className="container">
          <SectionHeading
            label="AI AGENT SERVICES"
            title={
              <>
                Six core sectors powered by{" "}
                <span className="gradient-text">TensorixAI Agents.</span>
              </>
            }
            description="Hover or tap any sector card to slide up full AI agent capabilities, live performance metrics, and deployment workflows."
          />

          <motion.div
            className="sector-card-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            {sectorServices.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </motion.div>

          <div className="center-action">
            <Link to="/services" className="btn-outline">
              Inspect TensorixAI Core &amp; Comparison <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* COMPANY VIDEO SHOWCASE */}
      <CompanyVideoShowcase />

      {/* FEATURE / CONNECTED INTELLIGENCE */}
      <section className="feature-section section-padding">
        <div className="container feature-layout">
          <Reveal className="feature-art">
            <SectorOrbitRing
              sectors={sectorServices}
              activeId={homeActiveSector}
              onSelect={setHomeActiveSector}
              centerTitle="TensorixAI"
              centerSub="CORE HUB"
            />
          </Reveal>

          <Reveal className="feature-content">
            <span className="section-label">OUR ARCHITECTURE</span>

            <h2 className="section-title">
              From live telemetry to{" "}
              <span className="gradient-text">autonomous outcomes.</span>
            </h2>

            <p className="section-description">
              Every TensorixAI agent connects back to a centralized reasoning
              core—giving your teams unified visibility, instant defect
              isolation, and measurable operational ROI.
            </p>

            <div className="feature-points">
              <div>
                <CheckCircle2 size={18} />
                <span>Centralized TensorixAI Core orchestration</span>
              </div>
              <div>
                <CheckCircle2 size={18} />
                <span>Self-healing TEHTER defect detection &amp; correction</span>
              </div>
              <div>
                <CheckCircle2 size={18} />
                <span>Enterprise-grade private cloud &amp; edge deployment</span>
              </div>
            </div>

            <Link to="/services" className="btn-primary">
              Explore Core Hub <ArrowRight size={17} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* TIMELINE LAYOUT + CARD FORMAT */}
      <section className="timeline-section section-padding">
        <div className="container">
          <SectionHeading
            label="EXECUTION TIMELINE"
            title={
              <>
                From discovery to{" "}
                <span className="gradient-text">autonomous scale.</span>
              </>
            }
            description="A structured timeline layout designed to take your operation from raw data to live AI agents in weeks."
            center
          />

          <div className="timeline-track">
            {homeTimelineSteps.map((step) => (
              <Reveal key={step.number} className="timeline-item">
                <div className="timeline-marker">
                  <span>{step.number}</span>
                </div>
                <div className="timeline-card">
                  <div className="timeline-card-head">
                    <span className="timeline-tag">{step.tag}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}

/* ==============================
   ABOUT PAGE
================================ */

function About() {
  const values = [
    {
      icon: <Lightbulb />,
      title: "Curiosity",
      text: "We push applied AI research forward to solve hard industrial and enterprise challenges."
    },
    {
      icon: <Target />,
      title: "Purpose",
      text: "Every AI agent is engineered around concrete operational metrics, not hype."
    },
    {
      icon: <ShieldCheck />,
      title: "Responsibility",
      text: "We build transparent, auditable systems with strict data sovereignty and human guardrails."
    },
    {
      icon: <Rocket />,
      title: "Progress",
      text: "Continuous self-healing and closed-loop optimization keep our clients ahead."
    }
  ];

  return (
    <>
      <PageHero
        label="ABOUT TENSORIXAI"
        title={
          <>
            Engineering intelligence where{" "}
            <span className="gradient-text">autonomy meets reliability.</span>
          </>
        }
        text="Discover the vision, industrial roots, and engineering principles powering TensorixAI Private Limited."
      />

      <section className="section-padding">
        <div className="container about-story">
          <Reveal>
            <span className="section-label">OUR STORY</span>
            <h2 className="section-title">
              Built in Hosur to power{" "}
              <span className="gradient-text">global intelligent operations.</span>
            </h2>
          </Reveal>

          <Reveal>
            <p className="section-description">
              TensorixAI Private Limited specializes in hyper-automation,
              generative AI agents, large-scale computer vision for
              manufacturing, and predictive robotics diagnostics.
            </p>
            <p className="section-description">
              From smart factories and supply chains to renewable energy grids,
              precision agriculture, healthcare, and financial management, our
              centralized TensorixAI Core and TEHTER layer turn complex
              telemetry into reliable autonomous action.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="values-section section-padding">
        <div className="container">
          <SectionHeading
            label="OUR VALUES"
            title={
              <>
                The principles behind{" "}
                <span className="gradient-text">our engineering.</span>
              </>
            }
            description="Our values guide how we design models, safeguard data, and partner with industry leaders."
            center
          />

          <div className="values-grid">
            {values.map((value) => (
              <Reveal key={value.title}>
                <div className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3>{value.title}</h3>
                  <p>{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="about-highlight section-padding">
        <div className="container highlight-box">
          <div>
            <span className="section-label">OUR VISION</span>
            <h2 className="section-title">
              A future where intelligent agents{" "}
              <span className="gradient-text">elevate every enterprise.</span>
            </h2>
          </div>

          <div className="highlight-symbol">
            <Globe2 size={88} strokeWidth={1.1} />
          </div>
        </div>
      </section>

      <CTA
        title="Let's build intelligent operations together."
        text="Bring us your toughest workflow or quality challenge—we will design the right AI Agent architecture."
      />
    </>
  );
}

/* ==============================
   SERVICES PAGE
================================ */

const quickAskSuggestions = [
  "Can TensorixAI integrate with legacy PLCs or SAP?",
  "How long does a Manufacturing pilot take?",
  "How is healthcare & financial data secured?"
];

function generateCustomQuestionReply(questionText) {
  const q = questionText.toLowerCase();
  if (q.includes("plc") || q.includes("sap") || q.includes("erp") || q.includes("integrat")) {
    return "Yes! TensorixAI Core provides native OPC-UA, MQTT, REST, and ERP/SAP connectors so your existing plant machinery and enterprise databases integrate smoothly with zero hardware replacement.";
  }
  if (q.includes("time") || q.includes("long") || q.includes("pilot") || q.includes("week")) {
    return "Our standard pilot launches in 2 to 4 weeks: Week 1 audits data & telemetry, Week 2 configures TensorixAI Core, and Weeks 3–4 run live AI agents with TEHTER verification.";
  }
  if (q.includes("secur") || q.includes("privac") || q.includes("data") || q.includes("health") || q.includes("financ")) {
    return "All sensitive Healthcare, Financial, and Industrial IP stays inside your private VPC or air-gapped on-premise cluster with end-to-end encryption and full audit logs.";
  }
  return `Thanks for asking: "${questionText}". Our domain AI engineers will tailor a TensorixAI Core + TEHTER walkthrough for your exact workflow—reach us anytime at info@tensorixai.com or on the Contact page!`;
}

function Services() {
  const [activeSectorId, setActiveSectorId] = useState(sectorServices[0].id);
  const [openFaq, setOpenFaq] = useState(0);
  const [customQuestion, setCustomQuestion] = useState("");
  const [customResponse, setCustomResponse] = useState(null);

  const activeSector =
    sectorServices.find((s) => s.id === activeSectorId) || sectorServices[0];

  function handleAskSubmit(e) {
    e.preventDefault();
    const trimmed = customQuestion.trim();
    if (!trimmed) return;
    setCustomResponse({
      question: trimmed,
      reply: generateCustomQuestionReply(trimmed)
    });
    setCustomQuestion("");
  }

  return (
    <>
      <PageHero
        label="AI AGENT SECTORS"
        title={
          <>
            Centralized intelligence for{" "}
            <span className="gradient-text">six mission-critical sectors.</span>
          </>
        }
        text="Every sector agent runs on TensorixAI Core—combining deep domain models, real-time computer vision, and TEHTER self-healing workflows."
        visual={<ServicesHeroVisual />}
      />

      {/* CENTRALIZED TENSORIXAI CORE HUB */}
      <section className="section-padding core-section">
        <div className="container">
          <SectionHeading
            label="CENTRALIZED ARCHITECTURE"
            title={
              <>
                <span className="gradient-text">TensorixAI Core</span>
              </>
            }
            description="One unified intelligence engine orchestrating autonomous AI Agents across all six sectors. Select any sector node below to inspect its live Core pipeline."
            center
          />

          <div className="core-showcase">
            <SectorOrbitRing
              sectors={sectorServices}
              activeId={activeSectorId}
              onSelect={setActiveSectorId}
              centerTitle="TensorixAI"
              centerSub="CORE ENGINE"
            />

            <motion.div
              key={activeSector.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="core-inspector-card"
            >
              <div className="core-inspector-top">
                <span className="section-label">
                  SECTOR {activeSector.number} · ACTIVE IN CORE
                </span>
                <span className="sector-metric-badge">{activeSector.metric}</span>
              </div>

              <h3>{activeSector.agentTitle}</h3>
              <p>{activeSector.description}</p>

              <ul className="sector-cap-list">
                {activeSector.capabilities.map((cap) => (
                  <li key={cap}>
                    <CheckCircle2 size={16} />
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="core-inspector-actions">
                <Link to="/contact" className="btn-primary">
                  Deploy {activeSector.title} Agent <ArrowRight size={16} />
                </Link>
                <Link to="/tehter" className="text-link">
                  See TEHTER Defect Flow <ArrowUpRight size={16} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ANIMATED 6 SECTORS GRID (NO EXTRA SERVICES) */}
      <section className="section-padding services-page">
        <div className="container">
          <SectionHeading
            label="OUR 6 AI AGENT SECTORS"
            title={
              <>
                Explore each{" "}
                <span className="gradient-text">specialized sector.</span>
              </>
            }
            description="Hover or tap any card to slide up detailed agent capabilities."
            center
          />

          <motion.div
            className="sector-card-grid"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.08 }}
          >
            {sectorServices.map((sector) => (
              <SectorCard key={sector.id} sector={sector} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* COMPARISON SECTION: TENSORIXAI VS OTHER COMPANIES */}
      <section className="section-padding comparison-section">
        <div className="container">
          <SectionHeading
            label="WHY TENSORIXAI"
            title={
              <>
                Our best service vs{" "}
                <span className="gradient-text">other companies.</span>
              </>
            }
            description="See how TensorixAI Core and autonomous sector agents outperform legacy automation vendors."
            center
          />

          <Reveal className="comparison-card">
            <div className="comparison-header">
              <div>Capability</div>
              <div className="comp-highlight">TensorixAI Core &amp; Agents</div>
              <div>Other Companies</div>
            </div>

            {comparisonRows.map((row) => (
              <div key={row.feature} className="comparison-row">
                <div className="comp-feature">{row.feature}</div>
                <div className="comp-tensorix">
                  <Check size={17} />
                  <span>{row.tensorix}</span>
                </div>
                <div className="comp-others">
                  <X size={16} />
                  <span>{row.others}</span>
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* CLIENT Q&A + ASK ANYTHING */}
      <section className="section-padding faq-section">
        <div className="container faq-layout">
          <div>
            <SectionHeading
              label="CLIENT QUESTIONS & REPLIES"
              title={
                <>
                  Questions from real{" "}
                  <span className="gradient-text">enterprise teams.</span>
                </>
              }
              description="Common questions leaders ask before launching TensorixAI Agents in production."
            />

            <div className="faq-list">
              {clientFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={item.question}
                    className={isOpen ? "faq-item open" : "faq-item"}
                  >
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <div>
                        <small>{item.clientRole}</small>
                        <span>{item.question}</span>
                      </div>
                      <ChevronDown size={19} className="faq-chevron" />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="faq-answer-wrap"
                        >
                          <p className="faq-answer">{item.answer}</p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>

          <Reveal className="ask-anything-card">
            <span className="section-label">ASK US ANYTHING</span>
            <h3>Have a specific question?</h3>
            <p>
              Ask anything about integration, sector models, pricing, or TEHTER
              defect correction and get an instant response.
            </p>

            <div className="ask-chips">
              {quickAskSuggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="ask-chip"
                  onClick={() => {
                    setCustomResponse({
                      question: suggestion,
                      reply: generateCustomQuestionReply(suggestion)
                    });
                  }}
                >
                  {suggestion}
                </button>
              ))}
            </div>

            <form onSubmit={handleAskSubmit} className="ask-form">
              <textarea
                rows="3"
                placeholder="Type your question here..."
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                required
              />
              <button type="submit" className="btn-primary">
                Ask TensorixAI <Send size={16} />
              </button>
            </form>

            {customResponse && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="ask-reply-box"
              >
                <small>YOUR QUESTION: {customResponse.question}</small>
                <p>{customResponse.reply}</p>
              </motion.div>
            )}
          </Reveal>
        </div>
      </section>

      <CTA
        title="Ready to put TensorixAI Core to work?"
        text="Tell us which sector you operate in and our engineers will build a live demo."
      />
    </>
  );
}

/* ==============================
   TEHTER PAGE
================================ */

const efficiencyGuides = [
  {
    number: "01",
    title: "Stream High-Frequency Telemetry",
    text: "Connect machine sensors, cameras, and ERP webhooks directly to TEHTER so anomalies are caught in milliseconds rather than end-of-shift."
  },
  {
    number: "02",
    title: "Define Smart Guardrails",
    text: "Set clear tolerance thresholds for autonomous auto-correction versus human approval—keeping critical decisions fast and safe."
  },
  {
    number: "03",
    title: "Automate Closed-Loop Patches",
    text: "Pair every recurring defect type with an instant corrective playbook (recalibration, rerouting, load-shifting, or quarantine)."
  },
  {
    number: "04",
    title: "Track Efficiency Gains Daily",
    text: "Review MTTR, scrap reduction, and energy savings inside TensorixAI Core to expand automation across additional lines."
  }
];

function Tehter() {
  const [selectedScenarioId, setSelectedScenarioId] = useState(tetherScenarios[0].id);
  const [simStep, setSimStep] = useState(3);

  const scenario =
    tetherScenarios.find((s) => s.id === selectedScenarioId) || tetherScenarios[0];

  function runDefectSimulation() {
    setSimStep(0);
    setTimeout(() => setSimStep(1), 650);
    setTimeout(() => setSimStep(2), 1400);
    setTimeout(() => setSimStep(3), 2200);
  }

  return (
    <>
      <PageHero
        label="INTRODUCING TEHTER"
        title={
          <>
            Animated service workflows with{" "}
            <span className="gradient-text">self-healing defect correction.</span>
          </>
        }
        text="Watch how TEHTER monitors live operations, isolates defects in real time, and executes automated corrections for maximum efficiency."
        visual={<TehterHeroVisual />}
      />

      {/* TEHTER OVERVIEW + VISUAL */}
      <section className="section-padding tehter-intro">
        <div className="container tehter-layout">
          <Reveal>
            <span className="section-label">THE TEHTER ENGINE</span>
            <h2 className="section-title">
              Connect detection, reasoning, and{" "}
              <span className="gradient-text">instant correction.</span>
            </h2>
            <p className="section-description">
              TEHTER is TensorixAI's real-time orchestration fabric. Instead of
              merely flagging problems after downtime occurs, TEHTER closes the
              loop between anomaly detection and verified recovery.
            </p>
            <Link to="/contact" className="btn-primary">
              Integrate TEHTER <ArrowRight size={17} />
            </Link>
          </Reveal>

          <Reveal>
            <div className="tehter-visual">
              <div className="tehter-circle circle-one" />
              <div className="tehter-circle circle-two" />

              <div className="tehter-core">
                <Layers3 size={52} />
                <strong>TEHTER</strong>
                <small>SELF-HEALING WORKFLOW</small>
              </div>

              <span className="tehter-tag tag-one">DETECT</span>
              <span className="tehter-tag tag-two">CORRECT</span>
              <span className="tehter-tag tag-three">OPTIMIZE</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ANIMATED SWIMLANE CHECKPOINT WORKFLOW */}
      <section className="section-padding tehter-process">
        <div className="container">
          <SectionHeading
            label="CROSS-LAYER CHECKPOINT WORKFLOW"
            title={
              <>
                How a TEHTER{" "}
                <span className="gradient-text">handoff cycle runs.</span>
              </>
            }
            description="Watch telemetry move across intelligence layers while TEHTER checkpoints catch drift and trigger self-healing automatically."
            center
          />

          <TetherSwimlaneFlow />
        </div>
      </section>

      {/* DEFECT DETECTION & AUTO-CORRECTION SIMULATOR */}
      <section className="section-padding defect-section">
        <div className="container">
          <SectionHeading
            label="DEFECT DETECTION & AUTO-CORRECTION"
            title={
              <>
                How TEHTER catches defects and{" "}
                <span className="gradient-text">corrects them automatically.</span>
              </>
            }
            description="Choose an industry scenario below and trigger a live defect-to-recovery cycle."
            center
          />

          <div className="defect-simulator-card">
            <div className="defect-tabs">
              {tetherScenarios.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setSelectedScenarioId(item.id);
                    runDefectSimulation();
                  }}
                  className={
                    selectedScenarioId === item.id
                      ? "defect-tab active"
                      : "defect-tab"
                  }
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="defect-steps-grid">
              <div className={`defect-step ${simStep >= 0 ? "active" : ""}`}>
                <div className="defect-step-icon warn">
                  <ShieldAlert size={20} />
                </div>
                <small>01 · DEFECT DETECTED</small>
                <h4>Anomaly Flagged</h4>
                <p>{scenario.defectName}</p>
              </div>

              <div className={`defect-step ${simStep >= 1 ? "active" : ""}`}>
                <div className="defect-step-icon info">
                  <Activity size={20} />
                </div>
                <small>02 · ROOT CAUSE</small>
                <h4>TEHTER Isolated Cause</h4>
                <p>{scenario.rootCause}</p>
              </div>

              <div className={`defect-step ${simStep >= 2 ? "active" : ""}`}>
                <div className="defect-step-icon fix">
                  <Wrench size={20} />
                </div>
                <small>03 · AUTO-CORRECTION</small>
                <h4>Autonomous Patch</h4>
                <p>{scenario.correction}</p>
              </div>

              <div className={`defect-step ${simStep >= 3 ? "active" : ""}`}>
                <div className="defect-step-icon ok">
                  <CheckCircle2 size={20} />
                </div>
                <small>04 · VERIFIED RECOVERY</small>
                <h4>Efficiency Protected</h4>
                <p>{scenario.gain}</p>
              </div>
            </div>

            <div className="defect-sim-footer">
              <button
                type="button"
                className="btn-primary"
                onClick={runDefectSimulation}
              >
                Replay Defect &amp; Auto-Correct Cycle <Activity size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* HOW TO EFFICIENTLY USE TEHTER (TIMELINE + CARD FORMAT) */}
      <section className="section-padding timeline-section">
        <div className="container">
          <SectionHeading
            label="EFFICIENCY PLAYBOOK"
            title={
              <>
                How to use TEHTER{" "}
                <span className="gradient-text">at peak efficiency.</span>
              </>
            }
            description="Follow this four-step blueprint to maximize throughput, minimize downtime, and scale across teams."
            center
          />

          <div className="timeline-track">
            {efficiencyGuides.map((guide) => (
              <Reveal key={guide.number} className="timeline-item">
                <div className="timeline-marker">
                  <span>{guide.number}</span>
                </div>
                <div className="timeline-card">
                  <h3>{guide.title}</h3>
                  <p>{guide.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTA
        title="Turn recurring defects into automated wins."
        text="See how TEHTER integrates with your existing machines, cloud stack, and operations."
      />
    </>
  );
}

/* ==============================
   CONTACT PAGE (CARDS, TIMELINE, LOCATION MAP)
================================ */

function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setSubmitted(false);
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      return;
    }
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <>
      <PageHero
        label="GET IN TOUCH"
        title={
          <>
            Connect with{" "}
            <span className="gradient-text">TensorixAI Hosur.</span>
          </>
        }
        text="Reach our AI engineering team for sector demos, TEHTER integration, or enterprise pilot deployments."
        visual={<ContactHeroVisual />}
      />

      {/* CONTACT DETAILS + FORM CARDS */}
      <section className="section-padding contact-section">
        <div className="container contact-layout">
          <Reveal className="contact-info">
            <span className="section-label">DIRECT CHANNELS</span>
            <h2 className="section-title">
              Let's launch your{" "}
              <span className="gradient-text">next AI agent workflow.</span>
            </h2>
            <p className="section-description">
              Share your target sector—Manufacturing, Supply Chain, Energy,
              Agriculture, Healthcare, or Financial Management—and we will reply
              with a concrete roadmap.
            </p>

            <div className="contact-detail">
              <div><Mail /></div>
              <span>
                <small>EMAIL</small>
                <strong>info@tensorixai.com</strong>
              </span>
            </div>

            <div className="contact-detail">
              <div><Phone /></div>
              <span>
                <small>PHONE</small>
                <strong>+91 95660 41928</strong>
              </span>
            </div>

            <div className="contact-detail">
              <div><MapPin /></div>
              <span>
                <small>REGISTERED OFFICE</small>
                <strong>
                  Door No. 7, Krishna Garden, ESIC Ring Road, Mookandapalli,
                  Hosur, Tamil Nadu 635126, India
                </strong>
              </span>
            </div>

            <div className="contact-detail">
              <div><Clock /></div>
              <span>
                <small>RESPONSE TIME</small>
                <strong>Mon – Sat · Instant Assistance 24/7</strong>
              </span>
            </div>
          </Reveal>

          <Reveal>
            <form className="contact-form" onSubmit={handleSubmit}>
              <h3>Send us a message</h3>
              <p>Fill in your project details and our Hosur desk will respond promptly.</p>

              <label htmlFor="contact-name">Your Name *</label>
              <input
                id="contact-name"
                type="text"
                name="name"
                placeholder="Enter your name"
                value={form.name}
                onChange={handleChange}
                required
              />

              <label htmlFor="contact-email">Email Address *</label>
              <input
                id="contact-email"
                type="email"
                name="email"
                placeholder="Enter your email"
                value={form.email}
                onChange={handleChange}
                required
              />

              <label htmlFor="contact-subject">Sector / Subject</label>
              <input
                id="contact-subject"
                type="text"
                name="subject"
                placeholder="e.g. Manufacturing AI Agents or TEHTER Pilot"
                value={form.subject}
                onChange={handleChange}
              />

              <label htmlFor="contact-message">Message *</label>
              <textarea
                id="contact-message"
                name="message"
                placeholder="Tell us about your operational goals..."
                rows="4"
                value={form.message}
                onChange={handleChange}
                required
              />

              <button type="submit" className="btn-primary">
                Send Message <Send size={17} />
              </button>

              {submitted && (
                <div className="form-success">
                  <CheckCircle2 size={18} />
                  <span>
                    Message received! Our TensorixAI engineering team will reach
                    out shortly.
                  </span>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE LOCATION MAP */}
      <section className="section-padding map-section">
        <div className="container">
          <SectionHeading
            label="LOCATION MAP"
            title={
              <>
                Visit TensorixAI in{" "}
                <span className="gradient-text">Hosur, Tamil Nadu.</span>
              </>
            }
            description="Door No. 7, Krishna Garden, ESIC Ring Road, Mookandapalli, Hosur, Krishnagiri, Tamil Nadu 635126, India."
            center
          />

          <Reveal className="map-card">
            <div className="map-embed-wrap">
              <iframe
                title="TensorixAI Location Map — Hosur, Tamil Nadu"
                src="https://www.openstreetmap.org/export/embed.html?bbox=77.795%2C12.725%2C77.855%2C12.762&amp;layer=mapnik&amp;marker=12.7435%2C77.8253"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="map-card-footer">
              <div>
                <strong>TensorixAI Private Limited</strong>
                <small>ESIC Ring Road, Mookandapalli, Hosur - 635126</small>
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Mookandapalli+ESIC+Ring+Road+Hosur+635126"
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
              >
                Open in Google Maps <ExternalLink size={16} />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* TIMELINE LAYOUT + CARD FORMAT */}
      <section className="section-padding timeline-section">
        <div className="container">
          <SectionHeading
            label="ONBOARDING TIMELINE"
            title={
              <>
                What happens after{" "}
                <span className="gradient-text">you reach out.</span>
              </>
            }
            description="A transparent step-by-step timeline from your first message to live AI agents."
            center
          />

          <div className="timeline-track">
            {contactTimelineSteps.map((step) => (
              <Reveal key={step.number} className="timeline-item">
                <div className="timeline-marker">
                  <span>{step.number}</span>
                </div>
                <div className="timeline-card">
                  <div className="timeline-card-head">
                    <span className="timeline-tag">{step.time}</span>
                  </div>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/* ==============================
   FOOTER (WITH RUNNING CO-PARTNERS MARQUEE)
================================ */

function Footer() {
  const marqueePartners = [...coPartners, ...coPartners, ...coPartners, ...coPartners];

  return (
    <footer className="footer">
      {/* RUNNING CO-PARTNERS STRIP */}
      <div className="partners-strip">
        <div className="container partners-strip-head">
          <span className="section-label">CO-PARTNERS &amp; INDUSTRIAL ALLIANCE</span>
          <p>Click any partner company to visit their official website and explore details.</p>
        </div>

        <div className="marquee-viewport">
          <div className="marquee-track">
            {marqueePartners.map((partner, idx) => (
              <a
                key={`${partner.id}-${idx}`}
                href={partner.url}
                target="_blank"
                rel="noreferrer"
                className="partner-marquee-card"
                aria-label={`Visit ${partner.name} official website`}
              >
                <PartnerLogoBadge type={partner.badgeType} />
                <div className="partner-marquee-info">
                  <strong>{partner.name}</strong>
                  <small>{partner.tagline}</small>
                </div>
                <ExternalLink size={16} className="partner-ext-icon" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand">
              <TensorixLogo size="md" />
            </Link>

            <p>
              Enterprise AI Agents, centralized TensorixAI Core intelligence,
              and TEHTER self-healing automation built in Hosur, India.
            </p>

            <div className="social-links">
              <a
                href="https://www.linkedin.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <LinkedinIcon size={17} />
              </a>

              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <InstagramIcon size={17} />
              </a>

              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <Code2 size={17} />
              </a>
            </div>
          </div>

          <div className="footer-column">
            <h4>Explore</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services &amp; Core</Link>
            <Link to="/tehter">TEHTER</Link>
          </div>

          <div className="footer-column">
            <h4>AI Agent Sectors</h4>
            <Link to="/services">Manufacturing &amp; Supply Chain</Link>
            <Link to="/services">Energy &amp; Agriculture</Link>
            <Link to="/services">Healthcare</Link>
            <Link to="/services">Financial Management</Link>
          </div>

          <div className="footer-column">
            <h4>Get in Touch</h4>
            <Link to="/contact">Contact &amp; Map</Link>
            <a href="mailto:info@tensorixai.com">info@tensorixai.com</a>
            <a href="tel:+919566041928">+91 95660 41928</a>
            <Link to="/contact">Start a Pilot</Link>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} TensorixAI Private Limited. All rights reserved.
          </span>
          <span>Hosur, Tamil Nadu, India · CIN: U62090TZ2026PTC037575</span>
        </div>
      </div>
    </footer>
  );
}

/* ==============================
   PAGE TRANSITIONS
================================ */

function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/tehter" element={<Tehter />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

/* ==============================
   MAIN APP
================================ */

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("tensorixai-theme") || "medium";
    } catch {
      return "medium";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("tensorixai-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  return (
    <>
      <Navbar theme={theme} onChangeTheme={setTheme} />
      <AnimatedRoutes />
      <Footer />
      <InstantAssistant />
    </>
  );
}
