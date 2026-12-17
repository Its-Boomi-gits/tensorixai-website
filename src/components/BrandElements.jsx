import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Sun,
  Contrast,
  Moon,
  MessageSquare,
  X,
  Send,
  Sparkles,
  ArrowRight
} from "lucide-react";

/* ==============================
   ANIMATED COMPANY LOGO (ONLY TensorixAI)
================================ */

export function TensorixLogo({ size = "md" }) {
  const letters = [
    { char: "t", tone: "orange" },
    { char: "e", tone: "orange" },
    { char: "n", tone: "orange" },
    { char: "s", tone: "blue" },
    { char: "o", tone: "orange" },
    { char: "r", tone: "orange" },
    { char: "i", tone: "orange" },
    { char: "x", tone: "orange" },
    { char: "A", tone: "blue" },
    { char: "I", tone: "blue" }
  ];

  return (
    <span className={`tensorix-logo tensorix-logo-${size}`} aria-label="TensorixAI">
      <span className="tensorix-wordmark">
        {letters.map((item, idx) => (
          <span
            key={idx}
            className={`logo-char tone-${item.tone}`}
            style={{ "--char-delay": `${idx * 0.06}s` }}
          >
            {item.char}
          </span>
        ))}
      </span>
      <span className="logo-shimmer" aria-hidden="true" />
    </span>
  );
}

/* ==============================
   3-THEME TOGGLE (LIGHT / MEDIUM / DARK)
================================ */

const themeOptions = [
  { id: "light", label: "Light", icon: <Sun size={15} /> },
  { id: "medium", label: "Medium", icon: <Contrast size={15} /> },
  { id: "dark", label: "Dark", icon: <Moon size={15} /> }
];

export function ThemeToggle({ theme, onChangeTheme }) {
  return (
    <div className="theme-toggle" role="group" aria-label="Color theme switcher">
      {themeOptions.map((opt) => {
        const active = theme === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChangeTheme(opt.id)}
            className={active ? "theme-btn active" : "theme-btn"}
            aria-label={`Switch to ${opt.label} theme`}
            aria-pressed={active}
            title={`${opt.label} Theme`}
          >
            {opt.icon}
            <span className="theme-btn-text">{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ==============================
   CO-PARTNER SVG EMBLEMS
================================ */

export function PartnerLogoBadge({ type }) {
  if (type === "rf") {
    return (
      <svg
        width="44"
        height="44"
        viewBox="0 0 64 64"
        className="partner-emblem"
        aria-hidden="true"
      >
        <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <circle cx="32" cy="32" r="21" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 2" />
        <text
          x="32"
          y="39"
          textAnchor="middle"
          fontFamily="Georgia, serif"
          fontWeight="700"
          fontSize="20"
          fill="currentColor"
        >
          RF
        </text>
      </svg>
    );
  }

  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 64 64"
      className="partner-emblem partner-emblem-jova"
      aria-hidden="true"
    >
      <path
        d="M32 6L54 14V31C54 44 44 53 32 58C20 53 10 44 10 31V14L32 6Z"
        fill="rgba(250, 204, 21, 0.16)"
        stroke="#facc15"
        strokeWidth="2.5"
      />
      <text
        x="32"
        y="38"
        textAnchor="middle"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontWeight="800"
        fontSize="18"
        fill="#facc15"
      >
        JM
      </text>
    </svg>
  );
}

/* ==============================
   INSTANT ASSISTANCE POPUP
================================ */

const quickTopics = [
  "Which 6 sectors do your AI agents cover?",
  "How does TEHTER detect & fix defects?",
  "Where is TensorixAI located?",
  "How can I book a live pilot?"
];

function getInstantReply(input) {
  const q = input.toLowerCase();

  if (q.includes("sector") || q.includes("service") || q.includes("manufactur") || q.includes("supply") || q.includes("energy") || q.includes("agri") || q.includes("health") || q.includes("financ")) {
    return {
      text: "TensorixAI delivers domain-trained AI Agents across 6 core sectors: Manufacturing, Supply Chain, Energy, Agriculture, Healthcare, and Financial Management—all orchestrated by TensorixAI Core.",
      link: { to: "/services", label: "Explore TensorixAI Core & Sectors" }
    };
  }

  if (q.includes("tehter") || q.includes("defect") || q.includes("fix") || q.includes("workflow")) {
    return {
      text: "TEHTER monitors live streams, flags anomalies or defects in real time, isolates the root cause, and runs automated self-healing corrections before downtime spreads.",
      link: { to: "/tehter", label: "Open TEHTER Workflow & Simulator" }
    };
  }

  if (q.includes("locat") || q.includes("address") || q.includes("map") || q.includes("hosur")) {
    return {
      text: "TensorixAI Private Limited is headquartered at Door No. 7, Krishna Garden, ESIC Ring Road, Mookandapalli, Hosur, Tamil Nadu 635126, India. You can inspect our interactive map on the Contact page.",
      link: { to: "/contact", label: "View Location Map & Contact" }
    };
  }

  return {
    text: "Our Hosur engineering team can launch a tailored AI Agent & TEHTER pilot in 2–4 weeks. Share your use case on our Contact page or call +91 95660 41928 for immediate assistance.",
    link: { to: "/contact", label: "Start a Pilot Conversation" }
  };
}

export function InstantAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hi! Welcome to TensorixAI Instant Assistance. Ask about our 6 AI Agent sectors, TEHTER defect correction, or booking a pilot."
    }
  ]);

  function handleSend(textToSend) {
    const query = (textToSend ?? input).trim();
    if (!query) return;

    const reply = getInstantReply(query);
    setMessages((prev) => [
      ...prev,
      { sender: "user", text: query },
      { sender: "bot", text: reply.text, link: reply.link }
    ]);

    if (!textToSend) {
      setInput("");
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    handleSend();
  }

  return (
    <div className="assistant-widget">
      <AnimatePresence>
        {open && (
          <motion.div
            className="assistant-popup"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            role="dialog"
            aria-label="TensorixAI Instant Assistance"
          >
            <div className="assistant-header">
              <div className="assistant-title">
                <span className="live-dot" />
                <div>
                  <strong>TensorixAI Instant Assistance</strong>
                  <small>AI Concierge · Typical reply &lt; 2s</small>
                </div>
              </div>
              <button
                type="button"
                className="assistant-close"
                onClick={() => setOpen(false)}
                aria-label="Close instant assistance"
              >
                <X size={18} />
              </button>
            </div>

            <div className="assistant-body">
              {messages.map((msg, index) => (
                <div key={index} className={`assistant-msg ${msg.sender}`}>
                  <p>{msg.text}</p>
                  {msg.link && (
                    <Link
                      to={msg.link.to}
                      onClick={() => setOpen(false)}
                      className="assistant-msg-link"
                    >
                      {msg.link.label} <ArrowRight size={14} />
                    </Link>
                  )}
                </div>
              ))}

              <div className="assistant-chips">
                {quickTopics.map((topic) => (
                  <button
                    key={topic}
                    type="button"
                    className="assistant-chip"
                    onClick={() => handleSend(topic)}
                  >
                    <Sparkles size={12} /> {topic}
                  </button>
                ))}
              </div>
            </div>

            <form className="assistant-input-bar" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Ask anything about TensorixAI..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Ask TensorixAI Instant Assistance"
              />
              <button type="submit" aria-label="Send question">
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className="assistant-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
      >
        <span className="live-dot" />
        <MessageSquare size={18} />
        <span>Instant Assistance</span>
      </button>
    </div>
  );
}
