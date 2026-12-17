import {
  Factory,
  Truck,
  Zap,
  Sprout,
  HeartPulse,
  Landmark
} from "lucide-react";

export const sectorServices = [
  {
    id: "manufacturing",
    number: "01",
    title: "Manufacturing",
    agentTitle: "Manufacturing AI Agents",
    shortTag: "Autonomous Plant & QA",
    metric: "99.4% Defect Accuracy",
    color: "orange",
    icon: <Factory size={22} />,
    image:
      "https://images.unsplash.com/photo-1717386255773-1e3037c81788?auto=format&fit=crop&w=1400&q=85",
    fallbackImage:
      "https://images.unsplash.com/photo-1716191299980-a6e8827ba10b?auto=format&fit=crop&w=1400&q=85",
    description:
      "Autonomous vision and predictive maintenance agents that inspect production lines, prevent machine downtime, and optimize factory throughput in real time.",
    capabilities: [
      "Real-time computer vision defect inspection",
      "Predictive CNC & robotics maintenance",
      "Autonomous production line scheduling"
    ]
  },
  {
    id: "supply-chain",
    number: "02",
    title: "Supply Chain",
    agentTitle: "Supply Chain AI Agents",
    shortTag: "Autonomous Logistics",
    metric: "38% Faster Fulfillment",
    color: "blue",
    icon: <Truck size={22} />,
    image:
      "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=85",
    fallbackImage:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=85",
    description:
      "Self-coordinating logistics agents that forecast demand shifts, balance warehouse stock, and reroute shipments before bottlenecks occur.",
    capabilities: [
      "Dynamic demand & inventory forecasting",
      "Automated supplier & freight rerouting",
      "Live warehouse fulfillment orchestration"
    ]
  },
  {
    id: "energy",
    number: "03",
    title: "Energy",
    agentTitle: "Energy AI Agents",
    shortTag: "Smart Grid & Renewables",
    metric: "29% Peak Load Saved",
    color: "teal",
    icon: <Zap size={22} />,
    image:
      "https://images.unsplash.com/photo-1452179535021-368bb0edc3a8?auto=format&fit=crop&w=1400&q=85",
    fallbackImage:
      "https://images.unsplash.com/photo-1452179535021-368bb0edc3a8?auto=format&fit=crop&w=1200&q=80",
    description:
      "Grid-intelligence agents that balance renewable generation, detect power anomalies early, and automate industrial energy efficiency.",
    capabilities: [
      "Solar & wind output forecasting",
      "Autonomous grid load & battery balancing",
      "Substation fault prediction & recovery"
    ]
  },
  {
    id: "agriculture",
    number: "04",
    title: "Agriculture",
    agentTitle: "Agriculture AI Agents",
    shortTag: "Precision Farming",
    metric: "41% Water Optimization",
    color: "green",
    icon: <Sprout size={22} />,
    image:
      "https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&w=1400&q=85",
    fallbackImage:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1400&q=85",
    description:
      "Field-monitoring AI agents combining drone imagery and soil telemetry to automate irrigation, detect crop stress, and maximize harvest yield.",
    capabilities: [
      "Aerial crop health & pest detection",
      "Automated precision irrigation control",
      "Soil nutrient & yield prediction models"
    ]
  },
  {
    id: "healthcare",
    number: "05",
    title: "Healthcare",
    agentTitle: "Healthcare AI Agents",
    shortTag: "Clinical Intelligence",
    metric: "3.2x Faster Triage",
    color: "purple",
    icon: <HeartPulse size={22} />,
    image:
      "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=1400&q=85",
    fallbackImage:
      "https://images.unsplash.com/photo-1512678080530-7760d81faba6?auto=format&fit=crop&w=1200&q=80",
    description:
      "Compliant clinical workflow agents that assist care teams with patient triage, diagnostic summarization, and hospital resource coordination.",
    capabilities: [
      "Intelligent patient intake & triage routing",
      "Diagnostic imaging & chart summarization",
      "Automated hospital bed & staff scheduling"
    ]
  },
  {
    id: "financial-management",
    number: "06",
    title: "Financial Management",
    agentTitle: "Financial AI Agents",
    shortTag: "Autonomous Finance",
    metric: "94% Faster Audit Cycles",
    color: "indigo",
    icon: <Landmark size={22} />,
    image:
      "https://images.unsplash.com/photo-1748609160056-7b95f30041f0?auto=format&fit=crop&w=1400&q=85",
    fallbackImage:
      "https://images.unsplash.com/photo-1748609160056-7b95f30041f0?auto=format&fit=crop&w=1200&q=80",
    description:
      "High-precision financial agents that automate ledger reconciliation, flag anomalous transactions instantly, and simulate cash-flow scenarios.",
    capabilities: [
      "Real-time fraud & anomaly detection",
      "Automated cash-flow & treasury forecasting",
      "Continuous compliance & audit readiness"
    ]
  }
];

export const comparisonRows = [
  {
    feature: "Architecture",
    tensorix: "Centralized TensorixAI Core with domain-tuned autonomous agents",
    others: "Disconnected point scripts and static rule bots"
  },
  {
    feature: "Defect Handling (TEHTER)",
    tensorix: "Real-time defect detection + automated root-cause self-correction",
    others: "Manual alerts only after downtime or failures happen"
  },
  {
    feature: "Sector Coverage",
    tensorix: "Purpose-built for Manufacturing, Supply Chain, Energy, Agriculture, Healthcare & Finance",
    others: "Generic templates requiring heavy custom rewrites"
  },
  {
    feature: "Deployment Speed",
    tensorix: "Rapid pilot integration in 2–4 weeks with live telemetry",
    others: "6–12 month rigid consulting cycles"
  },
  {
    feature: "Data Privacy & Control",
    tensorix: "Private VPC / on-premise edge deployment with full audit trails",
    others: "Data sent to shared third-party SaaS endpoints"
  },
  {
    feature: "Continuous Efficiency",
    tensorix: "Closed-loop feedback agents optimize throughput every cycle",
    others: "Static workflows that degrade as operations evolve"
  }
];

export const clientFaqs = [
  {
    question: "How quickly can TensorixAI deploy AI agents into our existing factory or ERP systems?",
    clientRole: "Operations Director · Manufacturing Client",
    answer:
      "Most clients launch a live pilot within 2 to 4 weeks. TensorixAI Core connects to your existing PLCs, cameras, ERP, or SCADA APIs without replacing your current hardware."
  },
  {
    question: "What happens when an AI agent detects a production defect or supply chain delay?",
    clientRole: "Head of Quality & Logistics · Industrial Partner",
    answer:
      "Through our TEHTER orchestration layer, the agent immediately isolates the defective batch or delayed route, executes a pre-approved corrective action, and notifies your team with full root-cause traceability."
  },
  {
    question: "Can TensorixAI run securely on-premise for sensitive Healthcare and Financial data?",
    clientRole: "CTO · Enterprise Healthcare & FinTech",
    answer:
      "Yes. TensorixAI Core supports private cloud, hybrid, and air-gapped on-premise deployments so patient records, financial ledgers, and proprietary manufacturing IP never leave your boundary."
  },
  {
    question: "Do our teams need deep AI expertise to manage the agents day to day?",
    clientRole: "Plant & Grid Manager · Energy & Agriculture",
    answer:
      "No. We provide intuitive human-in-the-loop dashboards, natural-language controls, and automated health checks so domain operators can supervise agents effortlessly."
  }
];

export const tetherScenarios = [
  {
    id: "mfg",
    label: "Manufacturing Line",
    defectName: "Micro-fracture & CNC torque drift detected on Station 04",
    rootCause: "Spindle thermal variance (+4.8°C) caused tolerance deviation of 0.14 mm",
    correction: "TEHTER paused feeder, recalibrated CNC offset (-0.12 mm), and routed unit to QA bin",
    gain: "Zero scrap escape · 1.4s recovery"
  },
  {
    id: "supply",
    label: "Supply Chain Node",
    defectName: "Inbound carrier delay threatening Tier-1 assembly inventory",
    rootCause: "Highway bottleneck detected 6 hrs ahead of SLA window",
    correction: "TEHTER rebalanced regional buffer stock and dispatched secondary carrier automatically",
    gain: "100% on-time line continuity"
  },
  {
    id: "energy",
    label: "Smart Energy Grid",
    defectName: "Harmonic voltage surge on Substation B during peak tariff",
    rootCause: "Sudden cloud-cover dip reduced solar feed by 22%",
    correction: "TEHTER shifted load to BESS battery bank and throttled non-critical HVAC for 18 mins",
    gain: "31% peak penalty avoided"
  },
  {
    id: "finance",
    label: "Financial Ledger",
    defectName: "Duplicate vendor invoice & anomalous FX settlement flagged",
    rootCause: "Mismatched PO checksum across multi-currency batch #409",
    correction: "TEHTER quarantined payout, cross-verified ERP receipt, and issued audit alert",
    gain: "₹14.6L erroneous payout prevented"
  }
];

export const coPartners = [
  {
    id: "rf",
    name: "RIGIDFAB ENGINEERS INDIA PVT LTD - HOSUR",
    shortName: "RIGIDFAB ENGINEERS",
    tagline: "Shaping the Future · Industrial Fabrication & PEB Engineering, Hosur",
    url: "https://www.rigidfab.com/",
    badgeType: "rf"
  },
  {
    id: "jova",
    name: "Jova Metcraft",
    shortName: "JOVA METCRAFT",
    tagline: "Excellence in Metal Crafting · Precision CNC & Metalwork, Hosur",
    url: "https://jovametcraft.com/",
    badgeType: "jova"
  }
];

export const homeTimelineSteps = [
  {
    number: "01",
    title: "Discover & Audit",
    tag: "Week 1",
    text: "Map bottlenecks, sensor feeds, ERP/CRM data, and measurable KPIs across your target sector."
  },
  {
    number: "02",
    title: "TensorixAI Core Blueprint",
    tag: "Week 2",
    text: "Architect centralized reasoning pipelines and connect domain AI agents with TEHTER guardrails."
  },
  {
    number: "03",
    title: "Pilot Agent Deployment",
    tag: "Week 3–4",
    text: "Deploy live AI agents in shadow or supervised mode with real-time defect detection and telemetry."
  },
  {
    number: "04",
    title: "Autonomous Scale",
    tag: "Ongoing",
    text: "Expand across plants, grids, farms, clinics, or finance teams with continuous self-optimization."
  }
];

export const contactTimelineSteps = [
  {
    number: "01",
    title: "Instant Inquiry Review",
    time: "Within 2 Hours",
    text: "Our Hosur engineering desk reviews your sector goals and pairs you with a domain AI specialist."
  },
  {
    number: "02",
    title: "Live Architecture & Demo",
    time: "Day 1–2",
    text: "Walk through TensorixAI Core and TEHTER workflows tailored to your real operational data."
  },
  {
    number: "03",
    title: "Pilot Roadmap & ROI Plan",
    time: "Day 3–5",
    text: "Receive a clear scope, integration checklist, and projected efficiency gains."
  },
  {
    number: "04",
    title: "Agent Launch",
    time: "2–4 Weeks",
    text: "Go live with monitored AI agents, automated defect correction, and 24/7 support."
  }
];
