import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Zap,
  MapPin,
  Activity,
  Layers3,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

/* ==============================
   TRUE CIRCULAR 6-SECTOR ORBIT RING
   (No outer box — 6 named services placed radially around TensorixAI Core)
================================ */

export function SectorOrbitRing({
  sectors,
  activeId,
  onSelect,
  centerTitle = "TensorixAI",
  centerSub = "CORE"
}) {
  return (
    <div className="radial-orbit-stage">
      <div className="radial-glow" />
      <div className="radial-ring radial-ring-outer" />
      <div className="radial-ring radial-ring-inner" />

      {/* Radial spoke lines */}
      <svg viewBox="0 0 420 420" className="radial-spokes-svg" aria-hidden="true">
        {sectors.map((sector, index) => {
          const angle = (index * 60 - 90) * (Math.PI / 180);
          const x2 = 210 + Math.cos(angle) * 155;
          const y2 = 210 + Math.sin(angle) * 155;
          const isSelected = activeId === sector.id;
          return (
            <line
              key={sector.id}
              x1="210"
              y1="210"
              x2={x2}
              y2={y2}
              stroke={isSelected ? "var(--primary)" : "var(--border-bright)"}
              strokeWidth={isSelected ? "2.4" : "1.3"}
              strokeDasharray="6 5"
              className="signal-flow-line"
            />
          );
        })}
      </svg>

      {/* Center Core */}
      <div className="radial-center-core">
        <Cpu size={28} />
        <strong>{centerTitle}</strong>
        <span>{centerSub}</span>
      </div>

      {/* 6 Named Services Placed Around the Ring */}
      {sectors.map((sector, index) => {
        const angle = (index * 60 - 90) * (Math.PI / 180);
        const radiusPct = 38;
        const left = 50 + Math.cos(angle) * radiusPct;
        const top = 50 + Math.sin(angle) * radiusPct;
        const isSelected = activeId === sector.id;

        return (
          <button
            key={sector.id}
            type="button"
            onClick={() => onSelect && onSelect(sector.id)}
            style={{ left: `${left}%`, top: `${top}%` }}
            className={`radial-sector-node ${isSelected ? "active" : ""}`}
            aria-label={sector.title}
          >
            <span className="radial-node-icon">{sector.icon}</span>
            <span className="radial-node-label">{sector.title}</span>
          </button>
        );
      })}
    </div>
  );
}

/* ==============================
   TEHTER ANIMATED SWIMLANE & CHECKPOINT WORKFLOW
   (Unique TensorixAI cross-lane hand-off & mismatch catch diagram)
================================ */

const swimlanes = [
  {
    lane: "Plant Sensors",
    nodeA: "CNC & Press Line",
    checkpoint: { type: "ok", text: "Tolerance = ±0.02mm" }
  },
  {
    lane: "Vision AI Agent",
    nodeA: "Scan Surface",
    nodeB: "Flag Defect",
    checkpoint: { type: "warn", text: "+0.14mm Drift" }
  },
  {
    lane: "TEHTER Gate",
    nodeA: "Isolate Station 04",
    checkpoint: { type: "ok", text: "CNC Offset = Patched" }
  },
  {
    lane: "Robotics Agent",
    nodeA: "Auto-Recalibrate",
    checkpoint: { type: "ok", text: "QA = 100% Pass" }
  },
  {
    lane: "Zero-Defect Out",
    nodeA: "Verified Dispatch",
    checkpoint: null
  }
];

export function TetherSwimlaneFlow() {
  const [pulseIndex, setPulseIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setPulseIndex((prev) => (prev + 1) % swimlanes.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="swimlane-board">
      <div className="swimlane-rows">
        {swimlanes.map((row, idx) => {
          const isCurrent = pulseIndex === idx;
          return (
            <div
              key={row.lane}
              className={`swimlane-row ${isCurrent ? "is-pulsing" : ""}`}
              onClick={() => setPulseIndex(idx)}
            >
              <div className="swimlane-label">
                <span>{row.lane}</span>
              </div>

              <div
                className="swimlane-canvas"
                style={{ "--lane-offset": `${idx * 15}%` }}
              >
                <div className="swimlane-node-group">
                  <motion.div
                    className={`swimlane-node ${isCurrent ? "active" : ""}`}
                    animate={isCurrent ? { scale: [1, 1.04, 1] } : { scale: 1 }}
                    transition={{ duration: 0.6 }}
                  >
                    {row.nodeA}
                  </motion.div>

                  {row.nodeB && (
                    <>
                      <span className="swimlane-h-link" />
                      <div className={`swimlane-node ${isCurrent ? "active" : ""}`}>
                        {row.nodeB}
                      </div>
                    </>
                  )}
                </div>

                {row.checkpoint && (
                  <div className="swimlane-handoff">
                    <span className="swimlane-v-line" />
                    <span
                      className={`checkpoint-diamond ${
                        row.checkpoint.type === "warn" ? "warn" : "ok"
                      }`}
                    />
                    <span
                      className={`checkpoint-caption ${
                        row.checkpoint.type === "warn" ? "warn" : "ok"
                      }`}
                    >
                      {row.checkpoint.type === "warn" ? (
                        <AlertTriangle size={13} />
                      ) : (
                        <CheckCircle2 size={13} className="tick-green" />
                      )}
                      {row.checkpoint.text}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <p className="swimlane-footnote">
        <strong>Manufacturing AI Agents + TEHTER.</strong> Checkpoints sit on
        every hand-off from CNC machining to final dispatch, catching tolerances
        like <span className="footnote-warn">+0.14mm drift</span> and auto-calibrating
        before scrap leaves the line.
      </p>
    </div>
  );
}

/* ==============================
   OPEN PAGE HERO VISUALS (NO BOX FRAMES)
================================ */

export function ServicesHeroVisual() {
  const orbitLabels = [
    { x: 200, y: 34, tx: 200, ty: 16, anchor: "middle", name: "Manufacturing" },
    { x: 288, y: 84, tx: 304, ty: 88, anchor: "start", name: "Supply Chain" },
    { x: 288, y: 184, tx: 304, ty: 188, anchor: "start", name: "Energy" },
    { x: 200, y: 234, tx: 200, ty: 256, anchor: "middle", name: "Agriculture" },
    { x: 112, y: 184, tx: 96, ty: 188, anchor: "end", name: "Healthcare" },
    { x: 112, y: 84, tx: 96, ty: 88, anchor: "end", name: "Finance" }
  ];

  return (
    <div className="open-hero-visual">
      <svg viewBox="0 0 400 268" className="page-visual-svg" aria-hidden="true">
        <circle cx="200" cy="134" r="100" fill="none" stroke="var(--border-bright)" strokeWidth="1.3" strokeDasharray="6 5" className="svg-spin-slow" />
        <circle cx="200" cy="134" r="58" fill="none" stroke="var(--primary)" strokeWidth="1.5" opacity="0.55" />
        <path
          d="M200 34 L200 234 M112 84 L288 184 M288 84 L112 184"
          stroke="var(--primary)"
          strokeWidth="1.6"
          strokeDasharray="5 5"
          className="signal-flow-line"
        />
        <circle cx="200" cy="134" r="28" fill="var(--primary)" />
        <text x="200" y="138" textAnchor="middle" fill="#ffffff" fontSize="10.5" fontWeight="800">CORE</text>
        {orbitLabels.map((node) => (
          <g key={node.name}>
            <circle cx={node.x} cy={node.y} r="7.5" fill="var(--bg-base)" stroke="var(--accent-cyan)" strokeWidth="2.4" />
            <text
              x={node.tx}
              y={node.ty}
              textAnchor={node.anchor}
              fill="var(--text-main)"
              fontSize="11.5"
              fontWeight="700"
            >
              {node.name}
            </text>
          </g>
        ))}
      </svg>

      <div className="page-visual-highlights">
        <div className="pv-chip">
          <Cpu size={15} />
          <span>Centralized TensorixAI Core</span>
        </div>
        <div className="pv-chip">
          <Zap size={15} />
          <span>6 Domain-Tuned Agents</span>
        </div>
      </div>
    </div>
  );
}

export function TehterHeroVisual() {
  return (
    <div className="open-hero-visual">
      <svg viewBox="0 0 420 250" className="page-visual-svg" aria-label="Manufacturing AI Agents TEHTER Workflow">
        {/* Domain Badge Header */}
        <rect x="76" y="10" width="268" height="26" rx="13" fill="rgba(245, 143, 124, 0.14)" stroke="var(--border-bright)" strokeWidth="1.2" />
        <text x="210" y="27" textAnchor="middle" fill="var(--primary)" fontSize="10.5" fontWeight="800" letterSpacing="1.4">
          MANUFACTURING · AI AGENTS WORKFLOW
        </text>

        {/* Conveyor Line */}
        <line x1="34" y1="158" x2="386" y2="158" stroke="var(--border-bright)" strokeWidth="3" strokeLinecap="round" />
        <line x1="34" y1="158" x2="386" y2="158" stroke="var(--primary)" strokeWidth="2" strokeDasharray="8 8" className="signal-flow-line" />

        {/* Animated Workpiece Traveling on Manufacturing Line */}
        <motion.g
          animate={{ x: [0, 270, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <rect x="52" y="138" width="26" height="18" rx="4" fill="var(--primary)" />
          <circle cx="65" cy="147" r="3" fill="#ffffff" />
        </motion.g>

        {/* Station 1: CNC Line */}
        <g>
          <rect x="28" y="82" width="76" height="44" rx="10" fill="var(--bg-surface-strong)" stroke="var(--border-bright)" strokeWidth="1.4" />
          <text x="66" y="102" textAnchor="middle" fill="var(--text-main)" fontSize="10" fontWeight="700">CNC Line</text>
          <text x="66" y="116" textAnchor="middle" fill="var(--text-muted)" fontSize="8.5">Machining</text>
          <line x1="66" y1="126" x2="66" y2="158" stroke="var(--border-bright)" strokeWidth="1.5" />
        </g>

        {/* Station 2: Vision AI Agent + Scanning Beam */}
        <g>
          <rect x="122" y="68" width="88" height="46" rx="10" fill="var(--bg-surface-strong)" stroke="var(--primary)" strokeWidth="1.6" />
          <text x="166" y="89" textAnchor="middle" fill="var(--text-main)" fontSize="10" fontWeight="700">Vision Agent</text>
          <text x="166" y="103" textAnchor="middle" fill="var(--primary)" fontSize="8.5" fontWeight="700">AI Scan</text>
          <polygon points="154,114 178,114 190,158 142,158" fill="var(--primary)" opacity="0.18" />
          <circle cx="166" cy="158" r="5" fill="var(--accent-orange)" className="pulse-svg-dot" />
        </g>

        {/* Station 3: TEHTER Auto-Fix */}
        <g>
          <rect x="228" y="68" width="88" height="46" rx="10" fill="var(--bg-surface-strong)" stroke="var(--accent-cyan)" strokeWidth="1.6" />
          <text x="272" y="89" textAnchor="middle" fill="var(--text-main)" fontSize="10" fontWeight="700">TEHTER Fix</text>
          <text x="272" y="103" textAnchor="middle" fill="var(--accent-cyan)" fontSize="8.5" fontWeight="700">Auto-Patch</text>
          <line x1="272" y1="114" x2="272" y2="158" stroke="var(--accent-cyan)" strokeWidth="1.6" strokeDasharray="4 3" className="signal-flow-line" />
        </g>

        {/* Station 4: QA Verified */}
        <g>
          <rect x="332" y="82" width="66" height="44" rx="10" fill="var(--bg-surface-strong)" stroke="#10B981" strokeWidth="1.6" />
          <text x="365" y="102" textAnchor="middle" fill="var(--text-main)" fontSize="10" fontWeight="700">QA Pass</text>
          <text x="365" y="116" textAnchor="middle" fill="#10B981" fontSize="8.5" fontWeight="700">0 Scrap</text>
          <circle cx="365" cy="158" r="5.5" fill="#10B981" className="pulse-svg-dot" />
        </g>

        {/* Feedback Loop Arc */}
        <path
          d="M 272 174 Q 168 214 66 174"
          fill="none"
          stroke="var(--primary)"
          strokeWidth="1.8"
          strokeDasharray="6 5"
          className="signal-flow-line"
        />
        <text x="168" y="206" textAnchor="middle" fill="var(--text-muted)" fontSize="9.5" fontWeight="700">
          Closed-Loop CNC Recalibration &amp; Defect Prevention
        </text>
      </svg>

      <div className="page-visual-highlights">
        <div className="pv-chip">
          <Activity size={15} />
          <span>Domain: Manufacturing AI Agents</span>
        </div>
        <div className="pv-chip">
          <Layers3 size={15} />
          <span>TEHTER Zero-Defect Loop</span>
        </div>
      </div>
    </div>
  );
}

export function ContactHeroVisual() {
  return (
    <div className="open-hero-visual">
      <svg viewBox="0 0 360 230" className="page-visual-svg" aria-hidden="true">
        <circle cx="180" cy="158" r="26" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.4" className="radar-pulse" />
        <circle cx="180" cy="158" r="56" fill="none" stroke="var(--primary)" strokeWidth="1.2" strokeDasharray="4 4" />
        <path
          d="M180 42 C156 42 138 60 138 83 C138 114 180 154 180 154 C180 154 222 114 222 83 C222 60 204 42 180 42 Z"
          fill="var(--primary)"
          opacity="0.9"
        />
        <circle cx="180" cy="83" r="14" fill="#ffffff" />
      </svg>

      <div className="page-visual-highlights">
        <div className="pv-chip">
          <MapPin size={15} />
          <span>Mookandapalli, Hosur</span>
        </div>
        <div className="pv-chip">
          <Zap size={15} />
          <span>2-Hour Engineer Reply</span>
        </div>
      </div>
    </div>
  );
}
