import type { ProjectItem } from "@/types/portfolio";

export const flagshipProject: ProjectItem = {
  id: "porcitech",
  title: "Ecosistema PorciTech — Plataforma Integral de Gestión Porcina",
  tier: "flagship",
  role: "Scrum Master y Desarrollador Full Stack End-to-End",
  status: "Desplegado en Microsoft Azure • Demo a solicitud",
  summary:
    "Plataforma desplegada en Microsoft Azure para la administración técnica, sanitaria y zootécnica de granjas porcícolas. Integra panel web en Next.js 16, app móvil Android offline-first en Flutter (APK), API transaccional FastAPI sobre PostgreSQL/TimescaleDB y visión artificial biométrica sin contacto.",
  brief: {
    problem: "Pesar cerdos en báscula los estresa, y en los galpones sin internet los registros terminan en papel.",
    contribution:
      "Fui Scrum Master de un equipo de 4 y escribí la mayoría de los commits de la web, la API, la app y el módulo de visión.",
    result: "Plataforma web, API, app Android y estimación de peso por foto, desplegadas en Azure. Código público y APK descargable.",
  },
  highlights: [
    "Despliegue sobre Microsoft Azure (porcitech.me y api.porcitech.me, encendido para demostraciones) con Docker Compose aislado, Caddy 2 (HTTPS/HTTP3 automático) y túnel inverso SSH cifrado para cámaras IP Dahua sin abrir puertos en la granja.",
    "Estimación de peso sin contacto: segmentación YOLOv8n-seg, escala con marcadores ArUco y ecuación alométrica de Huxley sobre el área dorsal, con soporte multivista/EXIF. El regresor XGBoost sigue desactivado hasta validarlo contra báscula.",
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
    "Flutter (Riverpod)",
    "Docker",
    "Caddy",
    "Microsoft Azure",
  ],
  repoUrl: "https://github.com/DevAvirama/porcitech-nextjs",
  mobileAppUrl:
    "https://drive.google.com/drive/folders/1n1IvxP3fVUZj60PIBi_VnUuIzRq7y5DD?usp=sharing",
  caseStudySlug: "porcitech",
  modules: [
    {
      label: "Frontend Web",
      repoUrl: "https://github.com/DevAvirama/porcitech-nextjs",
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
        "RTSP Watcher",
      ],
      description:
        "Segmentación YOLOv8n-seg, calibración ArUco multi-diccionario y ecuación alométrica de Huxley, con soporte multivista/EXIF y vigilancia RTSP. Extracción de 12 rasgos morfométricos para un regresor XGBoost en laboratorio.",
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
    role: "Desarrollador Full Stack / Cloud e IA aplicada",
    status: "En Producción • Google Cloud Run & Gemini API",
    summary:
      "Microservicio RAG asíncrono que impulsa el asistente de IA de este portafolio. Opera con índice vectorial NumPy en memoria (< 1 ms, en Cloud Run), Structured Outputs con verificación de citas y seguridad IAM de mínimo privilegio.",
    brief: {
      problem: "Una página no responde de un vistazo todas las preguntas sobre un perfil.",
      contribution:
        "Lo desarrollé completo: API, recuperación de contexto, despliegue en Cloud Run y la interfaz del chat.",
      result: "Es el asistente de esta página y muestra las fuentes que cita.",
    },
    highlights: [
      "Arquitectura RAG liviana sin base vectorial externa (KISS/YAGNI): chunking contextual + embeddings de 768 dimensiones en RAM. Escalable a cero; hoy mantiene 1 instancia mínima, cubierta por créditos de GCP, para evitar el arranque en frío.",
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
    role: "Desarrollador Backend / Full Stack",
    status: "En Producción • Demo Multimodal en Cloud Run & Gemini API",
    summary:
      "Monorepo políglota para el escaneo, validación de calidad óptica y extracción estructurada de facturas y recibos (imágenes y PDF) con verificación aritmética determinista en producción sobre Google Cloud Run.",
    brief: {
      problem: "Pasar a mano los datos de facturas y recibos es lento y deja errores.",
      contribution:
        "Lo desarrollé completo: backend hexagonal, servicio de visión y demo.",
      result: "Demo en esta web: subes un documento y devuelve los datos con la suma verificada.",
    },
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
    role: "Desarrollador (interfaces y endpoints)",
    status: "Proyecto Institucional • Prototipo funcional",
    summary:
      "Plataforma modular en Django 5.2 (homeApp + inclusionApp) para el CTPI SENA Regional Cauca enfocada en la caracterización de aprendices con discapacidad y gestión de Planes Individuales de Ajustes Razonables (PIAR).",
    brief: {
      problem: "El centro necesita registrar a los aprendices con discapacidad y seguir sus planes de ajustes razonables (PIAR).",
      contribution:
        "Construí las pantallas del panel público, de inclusión y profesional, sus endpoints JSON y pruebas, sobre una base creada por otro integrante.",
      result: "Prototipo funcional; todavía no está en producción.",
    },
    highlights: [
      "Paneles de inclusión y del profesional PIAR con filtros y consulta de expedientes mediante endpoints JSON.",
      "Interfaz con HTML5 semántico, atributos ARIA y navegación por teclado.",
      "Pruebas automatizadas de las vistas con el test runner de Django.",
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
    brief: {
      problem: "Un negocio de alquiler de vehículos necesita controlar inventario y reservas.",
      contribution:
        "La desarrollé completa: modelos, autenticación y despliegue.",
      result: "API desplegada en Render con base de datos en Neon.",
    },
    highlights: [
      "Arquitectura MVC con modelos y migraciones versionadas mediante Sequelize ORM sobre PostgreSQL serverless (Neon.tech).",
      "Autenticación sin estado (stateless) mediante JSON Web Tokens (JWT) y hashing criptográfico de contraseñas con Bcrypt.",
      "Control reactivo de disponibilidad vehicular y despliegue continuo en Render Web Services.",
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
    note: "El servidor gratuito de Render puede tardar cerca de un minuto en despertar.",
  },
  {
    id: "danny-webpage",
    title: "DannyWebPage — Landing Page de Servicios Jurídicos",
    tier: "client",
    role: "Desarrollador Frontend",
    status: "Entregado a Cliente Real",
    summary:
      "Landing page profesional entregada a cliente real del sector jurídico (Derecho Laboral y Seguridad Social), diseñada con enfoque en conversión, claridad comercial y rendimiento.",
    brief: {
      problem: "Un abogado laboral necesitaba una página donde explicar sus servicios y recibir contactos.",
      contribution:
        "Diseñé y programé la página completa en HTML, CSS y JavaScript.",
      result: "Entregada al cliente y publicada.",
    },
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
