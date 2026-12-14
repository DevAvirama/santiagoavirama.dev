import type { ProjectItem, ProjectModule } from "@/types/portfolio";

/** Solo los textos; enlaces y tecnologías sin idioma se toman de `../projects`. */
export type ProjectText = Pick<
  ProjectItem,
  "title" | "role" | "status" | "summary" | "brief" | "highlights"
> &
  Partial<Pick<ProjectItem, "note" | "stack">>;

export type ModuleText = Pick<ProjectModule, "label" | "description"> &
  Partial<Pick<ProjectModule, "tech">>;

export const projectsEn: Record<string, ProjectText> = {
  porcitech: {
    title: "PorciTech Ecosystem — Complete Pig Farm Management Platform",
    role: "Scrum Master and End-to-End Full Stack Developer",
    status: "Deployed on Microsoft Azure • Demo on request",
    summary:
      "Platform deployed on Microsoft Azure for the technical, health and production management of pig farms. It combines a Next.js 16 web panel, an offline-first Android app in Flutter (APK), a transactional FastAPI API on PostgreSQL/TimescaleDB and contactless biometric computer vision.",
    brief: {
      problem: "Weighing pigs on a scale stresses them, and in barns without internet the records end up on paper.",
      contribution:
        "I was Scrum Master of a team of 4 and wrote most of the commits for the web app, the API, the mobile app and the vision module.",
      result: "Web platform, API, Android app and weight estimation from a photo, deployed on Azure. Public code and downloadable APK.",
    },
    highlights: [
      "Deployment on Microsoft Azure (porcitech.me and api.porcitech.me, turned on for demos) with isolated Docker Compose, Caddy 2 (automatic HTTPS/HTTP3) and an encrypted reverse SSH tunnel for Dahua IP cameras without opening ports on the farm.",
      "Contactless weight estimation: YOLOv8n-seg segmentation, scale from ArUco markers and Huxley's allometric equation on the dorsal area, with multi-view/EXIF support. The XGBoost regressor stays disabled until it is validated against a scale.",
      "FastAPI core API (66 /api/v1/ endpoints, 3-role RBAC) over 17 tables in PostgreSQL 16 + TimescaleDB (Continuous Aggregates, LAG() views for average daily gain and sanitary downtime), atomic idempotency (pg_advisory_xact_lock), FEFO inventory and Excel/PDF reports.",
      "Flutter mobile app (Clean Architecture + Riverpod 3 + fpdart) with a self-syncing FIFO Outbox queue, embedded multi-view camera, QR scanner and a distributable APK for field use.",
    ],
  },
  "portafolio-rag-api": {
    title: "portafolio-rag-api — Serverless RAG Assistant on Google Cloud Run",
    role: "Full Stack Developer / Cloud and applied AI",
    status: "In Production • Google Cloud Run & Gemini API",
    summary:
      "Asynchronous RAG microservice behind this portfolio's AI assistant. It runs with an in-memory NumPy vector index (< 1 ms, on Cloud Run), Structured Outputs with citation checking and least-privilege IAM security.",
    brief: {
      problem: "A single page cannot answer every question about a profile at a glance.",
      contribution: "I built all of it: API, context retrieval, Cloud Run deployment and the chat interface.",
      result: "It is the assistant on this page and it shows the sources it cites.",
    },
    highlights: [
      "Lightweight RAG architecture with no external vector database (KISS/YAGNI): contextual chunking + 768-dimension embeddings in RAM. It can scale to zero; today it keeps 1 minimum instance, covered by GCP credits, to avoid cold starts.",
      "Fully asynchronous FastAPI backend (google-genai client.aio + bounded timeouts) with JSON isolation against prompt injection and Structured Outputs that keep only the cited sources.",
      "Audited hardening: Secret Manager with a dedicated resource-level Service Account, HTTP 413 streaming cutoff (> 4 KB), CORS guaranteed on errors, non-root multi-stage container (UID 1001) and a deterministic Pytest suite.",
    ],
  },
  "doc-scan-monorepo": {
    title: "doc-scan-monorepo — Intelligent Document Extraction",
    role: "Backend / Full Stack Developer",
    status: "In Production • Multimodal demo on Cloud Run & Gemini API",
    summary:
      "Polyglot monorepo for scanning, optical quality validation and structured extraction of invoices and receipts (images and PDF) with deterministic arithmetic checks, in production on Google Cloud Run.",
    brief: {
      problem: "Typing invoice and receipt data by hand is slow and leaves errors.",
      contribution: "I built all of it: hexagonal backend, vision service and demo.",
      result: "Demo on this site: you upload a document and it returns the data with the total verified.",
    },
    highlights: [
      "Designed core_api in Python with Hexagonal Architecture (Ports and Adapters) and asynchronous persistence in PostgreSQL (SQLAlchemy Async / asyncpg).",
      "doc-scan-api microservice (cv_service) deployed on Cloud Run with magic bytes validation, an OpenCV optical filter, asynchronous Gemini Multimodal (Structured Outputs) and deterministic Decimal verification after the LLM.",
      "Public demo hardening: ephemeral processing with no document storage, anti-decompression-bomb limit (<= 25 MP), ASGI 413 streaming cutoff (> 5 MB), per-instance LRU rate limiting, JSON application logs without PII and a non-root multi-stage container (UID 1001).",
    ],
  },
  "ssisena-inclusion": {
    title: "SSISENA — Inclusion and PIAR Management Module",
    role: "Developer (interfaces and endpoints)",
    status: "Institutional Project • Working prototype",
    summary:
      "Modular Django 5.2 platform (homeApp + inclusionApp) for SENA CTPI Regional Cauca, focused on recording apprentices with disabilities and managing Individual Reasonable Accommodation Plans (PIAR).",
    brief: {
      problem: "The center needs to register apprentices with disabilities and follow up on their reasonable accommodation plans (PIAR).",
      contribution:
        "I built the public, inclusion and professional panel screens, their JSON endpoints and tests, on a base created by another team member.",
      result: "Working prototype; not in production yet.",
    },
    highlights: [
      "Inclusion and PIAR professional panels with filters and record lookup through JSON endpoints.",
      "Interface with semantic HTML5, ARIA attributes and keyboard navigation.",
      "Automated view tests with the Django test runner.",
    ],
    stack: ["Python", "Django 5.2", "Semantic HTML5", "Tailwind CSS", "JavaScript", "WAI-ARIA (a11y)"],
  },
  "api-restful-express": {
    title: "api_restful_express — Vehicle Rental RESTful API",
    role: "Backend Developer",
    status: "Deployed in Production • Render & Neon",
    summary:
      "Transactional RESTful API in Node.js and Express with the MVC pattern to manage vehicle inventory, bookings and availability, persisted in PostgreSQL.",
    brief: {
      problem: "A vehicle rental business needs to control inventory and bookings.",
      contribution: "I built all of it: models, authentication and deployment.",
      result: "API deployed on Render with its database on Neon.",
    },
    highlights: [
      "MVC architecture with versioned models and migrations using Sequelize ORM on serverless PostgreSQL (Neon.tech).",
      "Stateless authentication with JSON Web Tokens (JWT) and password hashing with Bcrypt.",
      "Reactive control of vehicle availability and continuous deployment on Render Web Services.",
    ],
    note: "Render's free server can take about a minute to wake up.",
  },
  "danny-webpage": {
    title: "DannyWebPage — Legal Services Landing Page",
    role: "Frontend Developer",
    status: "Delivered to a Real Client",
    summary:
      "Professional landing page delivered to a real client in the legal sector (Labor Law and Social Security), designed for conversion, clear messaging and performance.",
    brief: {
      problem: "A labor lawyer needed a page to explain their services and receive inquiries.",
      contribution: "I designed and coded the whole page in HTML, CSS and JavaScript.",
      result: "Delivered to the client and published.",
    },
    highlights: [
      "Built without heavy dependencies using semantic HTML5, modern CSS3 (Custom Properties, Grid, Flexbox) and plain JavaScript.",
      "Sober, responsive visual identity optimized for fast loading on mobile and desktop.",
      "Clear structure of legal practice areas, track record and direct contact channels.",
    ],
  },
};

/** Claves: `repoUrl` de cada módulo. */
export const modulesEn: Record<string, ModuleText> = {
  "https://github.com/DevAvirama/porcitech-nextjs": {
    label: "Web Frontend",
    description:
      "Admin panel with 10 functional domains, average daily gain charts in native SVG, live MJPEG streaming, sanitary downtime audits, Excel/PDF export and a public QR passport (/trace/[id]).",
    tech: ["Next.js 16", "React 19", "Tailwind CSS v4", "Feature-Driven", "QR passport"],
  },
  "https://github.com/DevAvirama/api_porcitech": {
    label: "Core API",
    description:
      "Backend with 66 endpoints (/api/v1/) over 17 tables, Continuous Aggregates, atomic idempotency (pg_advisory_xact_lock), FEFO inventory, embedded AI in production and sanitized Excel/PDF reports.",
  },
  "https://github.com/DevAvirama/Vision_Artificial": {
    label: "Computer Vision",
    description:
      "YOLOv8n-seg segmentation, multi-dictionary ArUco calibration and Huxley's allometric equation, with multi-view/EXIF support and RTSP monitoring. Extracts 12 morphometric features for an XGBoost regressor in the lab.",
    tech: ["YOLOv8n-seg", "OpenCV / ArUco", "Hu moments", "RTSP Watcher"],
  },
  "https://github.com/DevAvirama/porcitech_mobile": {
    label: "Mobile App",
    description:
      "Offline-first Android app in 3 layers (8 modules) with a self-syncing FIFO Outbox queue, built-in multi-view camera, glove-friendly keypad, QR scanner and an APK ready for field deployment.",
    tech: ["Flutter", "Riverpod 3", "Clean Arch", "Outbox FIFO", "AI camera + QR"],
  },
};
