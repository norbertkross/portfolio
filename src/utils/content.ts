export interface Project {
  id: string;
  role: string;
  name: string;
  tagline: string;
  links: { label: string; url: string }[];
  description: string;
  images: string[];
  skills: string[];
  portrait?: boolean;
}

import brickGuard from "../assets/images/works/brickguard.webp";
import brickGuardIssues from "../assets/images/works/brickguard-issues.webp";
import watchful from "../assets/images/works/watchful.webp";
import watchfulLogs from "../assets/images/works/watchful-logs.webp";
import langGraph from "../assets/images/works/langgraph.webp";
import liveSpaces from "../assets/images/works/livespaces.webp";
import tokenCompressor from "../assets/images/works/token-compressor.webp";
import scoutWeave from "../assets/images/works/scoutWeave.png";
import codeAndCocktails from "../assets/images/works/cokeandcocktails.png";

export const projects: Project[] = [
  {
    id: "brickguard",
    name: "BrickGuard",
    role: "Product engineering",
    tagline: "Estate management for residents and property teams",
    description: "I built BrickGuard for gated estates and apartment communities across iOS, Android, and the web. Residents can pay service charges, report maintenance issues, request artisans, register visitors, and receive estate announcements. The web dashboard gives estate managers one place to track reports, payments, staff, and revenue.",
    links: [
      { label: "App Store", url: "https://apps.apple.com/gh/app/brickguard/id6828639427" },
      { label: "Manager dashboard", url: "https://brickguard.app/" },
    ],
    images: [brickGuard, brickGuardIssues],
    skills: ["iOS", "Android", "Web dashboard"],
    portrait: true,
  },
  {
    id: "watchful",
    name: "Watchful Retail",
    role: "Lead mobile engineer at NewRedo",
    tagline: "Incident reporting and lone-worker safety for retail",
    description: "I led mobile engineering for Watchful, a Flutter app that lets shop workers alert colleagues and central control to safety or security incidents. Managers can track lone-working sessions, and teams can record incidents, log weekly fire-safety checks, and run roll calls. I also contributed to the companion web application.",
    links: [
      { label: "App Store", url: "https://apps.apple.com/gh/app/watchful-retail/id6747971699" },
      { label: "Google Play", url: "https://play.google.com/store/apps/details?id=app.watchful.retail" },
    ],
    images: [watchful, watchfulLogs],
    skills: ["Flutter", "Firebase", "iOS", "Android"],
    portrait: true,
  },
  {
    id: "langgraph-builder",
    name: "LangGraph Builder",
    role: "Open-source project",
    tagline: "A native desktop editor for building and running AI agents",
    description: "I built a visual editor for assembling and running LangGraph workflows locally. It supports human approval steps, MCP tool calls, custom Python nodes, and run traces, and exports workflows as standalone Python projects.",
    links: [{ label: "GitHub repository", url: "https://github.com/norbertkross/langgraph-builder" }],
    images: [langGraph],
    skills: ["LangGraph", "Rust", "GPUI", "Python", "MCP"],
  },
  {
    id: "livespaces",
    name: "LiveSpaces",
    role: "Engineering team lead",
    tagline: "Digital signage and retail media for in-store screens",
    description: "I led the engineering team on LiveSpaces, a platform for publishing and scheduling content on in-store displays. It helps retailers manage their screens and gives advertisers a way to run campaigns across retail locations.",
    links: [{ label: "LiveSpaces website", url: "https://livespaces.io" }],
    images: [liveSpaces],
    skills: ["React", "Strapi", "Digital signage"],
  },
  {
    id: "token-compressor",
    name: "Token Compressor",
    role: "Open-source project",
    tagline: "Prompt compression for LLM workflows",
    description: "I built an LLMLingua-2 prompt compression tool with a Python core, FastAPI service, MCP server, CLI, and a React desktop interface for inspecting token savings and prompt changes.",
    links: [{ label: "GitHub repository", url: "https://github.com/norbertkross/tokens_compressor" }],
    images: [tokenCompressor],
    skills: ["Python", "LLMLingua-2", "FastAPI", "MCP", "React"],
  },
  {
    id: "scoutweave",
    role: "Web application",
    name: "Scoutweave",
    tagline: "Recruiting and applicant tracking",
    description:
      "ScoutWeave is a modern ATS that helps HR teams and recruiters attract, manage, and hire the best talent faster. It streamlines hiring with smart job campaigns, AI-powered resume parsing, and intelligent candidate matching—plus collaboration workflows and analytics to support better, faster decisions.",
    links: [{ label: "Website", url: "https://scoutweave.com" }],
    skills: ["React", "TypeScript", "Tailwind CSS", "AI/ML", "ATS"],
    images: [
      scoutWeave,
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/scoutweave2.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/scoutweave3.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/scoutweave4.png",
    ],
  },

  {
    id: "code-and-cocktails",
    role: "Mobile application",
    name: "Code & Cocktails",
    tagline: "Ticket verification and check-in for events",
    description:
      "Code & Cocktails is a Flutter-based ticket verification and management app for events. It enables organizers to scan QR codes for instant verification and real-time status checks, view analytics on ticket sales, check-ins, and attendance, search and filter attendees by name, email, or phone number, track check-in status with visual indicators, export verified ticket data to Excel or CSV, filter tickets by type (Early Bird, Squad packages, etc.) and view ticket details (pricing, quantity, coupon codes), and maintain a complete history of scanned tickets with offline caching for reliable access.",
    links: [
      { label: "Code & Cocktails", url: "https://codeandcocktails.live" },
    ],
    skills: ["Flutter", "Dart", "QR Scanning", "Analytics", "Offline Cache"],
    images: [
      codeAndCocktails,
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/cc2.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/cc1.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/cc3.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/cc4.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/cc5.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/cc6.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/cc8.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/cc9.png",
    ],
  },

  {
    id: "accraaa",
    role: "Mobile application",
    name: "Accraaa",
    tagline: "Dining and nightlife discovery in Ghana",
    description:
      "Where Should You Go? Find the perfect restaurant, bar, or club. See live crowd levels. Book your table in seconds. Every spot in Accra, one app.",
    links: [],
    skills: ["Mobile App", "Bookings", "Discovery", "Maps", "Realtime"],
    images: [
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/accraaa1.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/accraaa2.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/accraaa3.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/accraaa4.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/accraaa5.png",
    ],
  },

  {
    id: "baddie-society",
    role: "Mobile application",
    name: "BaddieSociety",
    tagline: "Mobile shopping for fashion",
    description:
      "BaddieSociety is the ultimate m-commerce app for women who love fashion and want to slay the game. With BaddieSociety you can shop the latest trends and styles from top brands and designers, get inspired by curated collections, lookbooks and influencers and shop the looks you love with just a few taps, enjoy exclusive deals, discounts, and rewards you won’t find anywhere else, and join a community of fierce and fabulous women who support each other and share their passion for fashion.",
    links: [],
    skills: ["E-commerce", "Mobile", "Payments", "Catalog", "Community"],
    images: [
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso1.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso2.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso3.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso4.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso5.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso6.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso7.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso8.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso9.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso10.png",
      "https://raw.githubusercontent.com/Sailnex/public-assets/refs/heads/main/sailnex/baddieso11.png",
    ],
  },
];
