import type { StackLayer } from "@/types/portfolio";

export const stackEn: Record<string, Pick<StackLayer, "title" | "description"> & Partial<Pick<StackLayer, "items">>> = {
  "frontend-mobile": {
    title: "Frontend & Mobile",
    description:
      "Reactive interfaces focused on user experience, web accessibility (a11y) and offline-first mobile use in the field.",
    items: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript (Strict)",
      "Tailwind CSS",
      "Flutter & Dart (Riverpod / Clean Arch)",
      "Semantic HTML5 & WAI-ARIA",
    ],
  },
  "backend-architecture": {
    title: "Backend & Architecture",
    description: "Transactional APIs, decoupled microservices and domain-driven design with typed contracts.",
    items: ["Python", "FastAPI", "Django 5.2", "Node.js & Express", "Hexagonal Architecture (Ports & Adapters)", "JWT & RBAC"],
  },
  "data-persistence": {
    title: "Data & Persistence",
    description: "Relational modeling, transactional integrity, asynchronous queries and time-series storage.",
  },
  "ai-computer-vision": {
    title: "AI & Computer Vision",
    description: "Image processing pipelines, contactless biometric inference and structured document extraction.",
    items: ["YOLOv8 (Segmentation & Detection)", "OpenCV", "ArUco Fiducial Markers", "Google Gemini Vision API (Structured Outputs)"],
  },
  "devops-linux-security": {
    title: "DevOps, Linux & Cybersecurity",
    description:
      "Reproducible environments, hardened unprivileged containers, continuous integration and auditing against international standards.",
  },
};
