import type {
  CertificationItem,
  ComplementaryCourse,
  EducationItem,
} from "@/types/portfolio";

const CTPI = "SENA — Center for Teleinformatics and Industrial Production (CTPI), Cauca";

export const educationEn: Record<string, Pick<EducationItem, "degree" | "institution" | "period" | "focus">> = {
  "adso-sena": {
    degree: "Technologist in Software Analysis and Development (ADSO)",
    institution: CTPI,
    period: "Coursework completed (Dec 2026) · Available for employment or an apprenticeship contract",
    focus: [
      "Scalable software architecture and design",
      "Full Stack development (Python, FastAPI, Django, Next.js, Node.js)",
      "Relational databases, transactional modeling and container deployments",
      "Technical leadership with agile methods (Scrum)",
    ],
  },
  "tecnico-sistemas-sena": {
    degree: "Computer Systems Technician",
    institution: CTPI,
    period: "January 2024",
    focus: [
      "Preventive and corrective maintenance of computer infrastructure",
      "Structured cabling, IP addressing and operating system support",
      "Basic administration of Linux and Windows environments",
    ],
  },
};

export const certificationsEn: Record<
  string,
  Pick<CertificationItem, "name" | "date" | "category" | "skills">
> = {
  "iso-27001-auditor": {
    name: "ISO/IEC 27001:2022 Internal Auditor",
    date: "December 2023",
    category: "Cybersecurity and Governance",
    skills: [
      "ISMS (Information Security Management Systems)",
      "Risk management and security controls",
      "ISO/IEC 27001:2022 compliance auditing",
    ],
  },
  "google-cybersecurity": {
    name: "Google Cybersecurity Professional Certificate",
    date: "February 2024",
    category: "Cybersecurity and Networks",
    skills: [
      "Linux system hardening and command line",
      "Network security, SIEM and vulnerability analysis",
      "Security task automation with Python and SQL",
      "Incident response and threat management",
    ],
  },
  "github-foundations": {
    name: "GitHub Foundations",
    date: "In progress",
    category: "DevOps and Collaborative Engineering",
    skills: [
      "Advanced version control with Git and branching workflows",
      "Workflow automation with GitHub Actions",
      "Repository security, governance and collaboration",
    ],
  },
};

/** Claves: nombre del curso en español. */
export const coursesEn: Record<string, Pick<ComplementaryCourse, "name" | "date">> = {
  "Arquitectura de Software Aplicada (17 h)": { name: "Applied Software Architecture (17 h)", date: "December 2026" },
  "Redes Informáticas de Internet": { name: "Internet Computer Networks", date: "May–June 2026" },
  "Fundamentos de Ingeniería de Software": { name: "Software Engineering Fundamentals", date: "May–June 2026" },
  "Introducción a la Terminal y Línea de Comandos": {
    name: "Introduction to the Terminal and Command Line",
    date: "May–June 2026",
  },
  "Developing Interpersonal Skills": { name: "Developing Interpersonal Skills", date: "July 2024" },
  "Diplomado en Gestión Integral del Servicio al Cliente": {
    name: "Diploma course in Comprehensive Customer Service Management",
    date: "July 2023",
  },
};
