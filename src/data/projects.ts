import type { ProjectItem } from "@/types/portfolio";

export const flagshipProject: ProjectItem = {
  id: "porcitech",
  title: "Ecosistema PorciTech — Plataforma Integral de Gestión Porcina",
  tier: "flagship",
  role: "Scrum Master y Desarrollador Full Stack End-to-End",
  status: "En Producción • Microsoft Azure (porcitech.me)",
  summary:
    "Plataforma productiva desplegada en Microsoft Azure para la administración técnica, sanitaria y zootécnica de granjas porcícolas. Integra panel web en Next.js 16, app móvil Android offline-first en Flutter (APK), API transaccional FastAPI sobre PostgreSQL/TimescaleDB y visión artificial biométrica sin contacto.",
  highlights: [
    "Despliegue en producción en porcitech.me y api.porcitech.me sobre Microsoft Azure con Docker Compose aislado, Caddy 2 (HTTPS/HTTP3 automático) y túnel inverso SSH cifrado para cámaras IP Dahua sin abrir puertos en la granja.",
    "Estimación biométrica de peso sin contacto mediante YOLOv8n-seg, calibración ArUco multi-diccionario, 12 rasgos morfométricos (7 Momentos de Hu), regresión XGBoost, fallback alométrico de Huxley y soporte multivista/EXIF.",
    "API Core FastAPI (66 endpoints /api/v1/, RBAC de 3 roles) sobre 17 tablas en PostgreSQL 16 + TimescaleDB (Continuous Aggregates, vistas LAG() de GMD y vacíos sanitarios), idempotencia atómica (pg_advisory_xact_lock), inventario FEFO y reportes Excel/PDF.",
    "App móvil en Flutter (Clean Architecture + Riverpod 3 + fpdart) con cola Outbox FIFO auto-sincronizable, cámara embebida multivista, escáner QR y APK distribuible para operación en campo.",
  ],
  stack: [
    "Next.js 16",
    "React 19",
    "Tailwind CSS v4",
    "Python",
    "FastAPI",
    "PostgreSQL 16",
    "TimescaleDB",
    "YOLOv8n-seg",
    "OpenCV / ArUco",
    "XGBoost",
    "Flutter (Riverpod)",
    "Docker",
    "Caddy",
    "Microsoft Azure",
  ],
  repoUrl: "https://github.com/DevAvirama/porcitech-nextjs",
  liveUrl: "https://porcitech.me",
  mobileAppUrl:
    "https://drive.google.com/drive/folders/1n1IvxP3fVUZj60PIBi_VnUuIzRq7y5DD?usp=sharing",
  caseStudySlug: "porcitech",
  modules: [
    {
      label: "Frontend Web",
      repoUrl: "https://github.com/DevAvirama/porcitech-nextjs",
      liveUrl: "https://porcitech.me",
      tech: [
        "Next.js 16",
        "React 19",
        "Tailwind CSS v4",
        "Feature-Driven",
        "Pasaporte QR",
      ],
      description:
        "Panel administrativo en 10 dominios funcionales con gráficas GMD en SVG nativo, streaming MJPEG en vivo, auditoría de vacíos sanitarios, exportación Excel/PDF y pasaporte público QR (/trace/[id]).",
    },
    {
      label: "API Core",
      repoUrl: "https://github.com/DevAvirama/api_porcitech",
      tech: [
        "FastAPI",
        "SQLAlchemy Async",
        "PostgreSQL 16",
        "TimescaleDB",
        "MJPEG/RTSP",
      ],
      description:
        "Backend de 66 endpoints (/api/v1/) sobre 17 tablas, Continuous Aggregates, idempotencia atómica (pg_advisory_xact_lock), inventario FEFO, IA embebida en producción y reportes Excel/PDF sanitizados.",
    },
    {
      label: "Visión Artificial",
      repoUrl: "https://github.com/DevAvirama/Vision_Artificial",
      tech: [
        "YOLOv8n-seg",
        "OpenCV / ArUco",
        "Momentos de Hu",
        "XGBoost",
        "RTSP Watcher",
      ],
      description:
        "Pipeline biométrico híbrido con segmentación YOLOv8n-seg, calibración ArUco multi-diccionario, 12 rasgos morfométricos + XGBoost, soporte multivista/EXIF y daemon autónomo de vigilancia RTSP.",
    },
    {
      label: "App Móvil",
      repoUrl: "https://github.com/DevAvirama/porcitech_mobile",
      downloadUrl:
        "https://drive.google.com/drive/folders/1n1IvxP3fVUZj60PIBi_VnUuIzRq7y5DD?usp=sharing",
      tech: [
        "Flutter",
        "Riverpod 3",
        "Clean Arch",
        "Outbox FIFO",
        "Cámara IA + QR",
      ],
      description:
        "App Android offline-first en 3 capas (8 módulos) con cola Outbox FIFO auto-sincronizable, cámara multivista integrada, teclado para guantes, escáner QR y APK listo para despliegue en campo.",
    },
  ],
};

export const featuredProjects: ProjectItem[] = [
  {
    id: "portafolio-rag-api",
    title: "portafolio-rag-api — Asistente RAG Serverless en Google Cloud Run",
    tier: "featured",
    role: "Arquitecto Cloud & Desarrollador Full Stack / AI Engineering",
    status: "En Producción • Google Cloud Run & Gemini API",
    summary:
      "Microservicio RAG asíncrono que impulsa el asistente de IA de este portafolio. Opera con índice vectorial NumPy en memoria (< 1 ms, escala a cero en Cloud Run), Structured Outputs con verificación de citas y seguridad IAM de mínimo privilegio.",
    highlights: [
      "Arquitectura RAG liviana sin base vectorial externa (KISS/YAGNI): chunking contextual + embeddings de 768 dimensiones en RAM y escala a 0 instancias en Cloud Run ($0 en reposo).",
      "Backend FastAPI 100% asíncrono (google-genai client.aio + timeouts acotados) con aislamiento JSON anti-prompt-injection y Structured Outputs que filtran únicamente fuentes citadas.",
      "Hardening auditado: Secret Manager con Service Account dedicada a nivel de recurso, corte streaming HTTP 413 (> 4 KB), CORS garantizado en errores, contenedor multi-stage no-root (UID 1001) y suite Pytest determinista.",
    ],
    stack: [
      "Python 3.12",
      "FastAPI Async",
      "Gemini API",
      "Structured Outputs",
      "NumPy",
      "Google Cloud Run",
      "Secret Manager & IAM",
      "Artifact Registry",
      "Docker (uv)",
      "Pytest & Ruff",
      "Next.js 16",
      "WAI-ARIA",
    ],
    repoUrl: "https://github.com/DevAvirama/portafolio-rag-api",
    liveUrl: "https://portafolio-rag-api-bnoa42plpq-uc.a.run.app/health",
    caseStudySlug: "portafolio-rag",
  },
  {
    id: "doc-scan-monorepo",
    title: "doc-scan-monorepo — Extracción Inteligente de Documentos",
    tier: "featured",
    role: "Arquitecto de Software y Desarrollador Backend/Full Stack",
    status: "En Producción • Demo Multimodal en Cloud Run & Gemini API",
    summary:
      "Monorepo políglota para el escaneo, validación de calidad óptica y extracción estructurada de facturas y recibos (imágenes y PDF) con verificación aritmética determinista en producción sobre Google Cloud Run.",
    highlights: [
      "Diseño de core_api en Python bajo Arquitectura Hexagonal (Puertos y Adaptadores) con persistencia asíncrona en PostgreSQL (SQLAlchemy Async / asyncpg).",
      "Microservicio doc-scan-api (cv_service) desplegado en Cloud Run con validación de magic bytes, filtro óptico OpenCV, Gemini Multimodal asíncrono (Structured Outputs) y verificación determinista Decimal post-LLM.",
      "Hardening de demo pública: procesamiento efímero sin persistencia de documentos, cota anti-decompression-bomb (<= 25 MP), corte streaming ASGI 413 (> 5 MB), rate limiting LRU por instancia, logs de aplicación JSON sin PII y contenedor multi-stage no-root (UID 1001).",
    ],
    stack: [
      "Python 3.12",
      "FastAPI Async",
      "OpenCV",
      "Gemini Multimodal",
      "Google Cloud Run",
      "SQLAlchemy Async",
      "PostgreSQL",
      "Next.js",
      "TypeScript",
      "Pytest",
      "Ruff",
      "Docker (uv)",
    ],
    repoUrl: "https://github.com/DevAvirama/doc-scan-monorepo",
    liveUrl: "https://doc-scan-api-11151434707.us-central1.run.app/health",
    caseStudySlug: "doc-scan",
  },
  {
    id: "ssisena-inclusion",
    title: "SSISENA — Módulo de Inclusión y Gestión PIAR",
    tier: "featured",
    role: "Desarrollador Backend & Frontend Accesible",
    status: "Proyecto Institucional • Prototipo funcional",
    summary:
      "Plataforma modular en Django 5.2 (homeApp + inclusionApp) para el CTPI SENA Regional Cauca enfocada en la caracterización de aprendices con discapacidad y gestión de Planes Individuales de Ajustes Razonables (PIAR).",
    highlights: [
      "Arquitectura modular en Django 5.2 separando el núcleo de acceso (homeApp) y el dominio de seguimiento e inclusión educativa (inclusionApp).",
      "Endpoints JSON asíncronos para filtrado dinámico multicriterio, consulta de expedientes de aprendices y trazabilidad de actas PIAR.",
      "Interfaz construida con HTML5 100% semántico, atributos ARIA y soporte estricto de accesibilidad web (a11y) y navegación completa por teclado.",
    ],
    stack: [
      "Python",
      "Django 5.2",
      "HTML5 Semántico",
      "Tailwind CSS",
      "JavaScript",
      "WAI-ARIA (a11y)",
    ],
  },
  {
    id: "api-restful-express",
    title: "api_restful_express — API RESTful de Alquiler de Vehículos",
    tier: "featured",
    role: "Desarrollador Backend",
    status: "Desplegado en Producción • Render & Neon",
    summary:
      "API RESTful transaccional en Node.js y Express bajo patrón MVC para la gestión de inventario vehicular, reservas y control de disponibilidad con persistencia en PostgreSQL.",
    highlights: [
      "Arquitectura MVC con modelos y migraciones versionadas mediante Sequelize ORM sobre PostgreSQL serverless (Neon.tech).",
      "Autenticación sin estado (stateless) mediante JSON Web Tokens (JWT) y hashing criptográfico de contraseñas con Bcrypt.",
      "Control reactivo de disponibilidad vehicular y despliegue continuo (CI/CD) en Render Web Services.",
    ],
    stack: [
      "Node.js",
      "Express",
      "Sequelize ORM",
      "PostgreSQL (Neon)",
      "JWT",
      "Bcrypt",
      "Render",
    ],
    repoUrl: "https://github.com/DevAvirama/api_restful_express",
    liveUrl: "https://api-restful-express.onrender.com",
  },
  {
    id: "danny-webpage",
    title: "DannyWebPage — Landing Page de Servicios Jurídicos",
    tier: "client",
    role: "Desarrollador Frontend",
    status: "Entregado a Cliente Real",
    summary:
      "Landing page profesional entregada a cliente real del sector jurídico (Derecho Laboral y Seguridad Social), diseñada con enfoque en conversión, claridad comercial y rendimiento.",
    highlights: [
      "Construcción sin dependencias pesadas en HTML5 semántico, CSS3 moderno (Custom Properties, Grid, Flexbox) y JavaScript puro.",
      "Identidad visual sobria y responsiva optimizada para tiempos de carga inmediatos en dispositivos móviles y escritorio.",
      "Estructuración clara de áreas de práctica legal, trayectoria comprobada y canales de contacto directo.",
    ],
    stack: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    repoUrl: "https://github.com/DevAvirama/DannyWebPage",
    liveUrl: "https://devavirama.github.io/DannyWebPage/",
  },
];
