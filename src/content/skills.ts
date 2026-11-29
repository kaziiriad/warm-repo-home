import type { SkillGroup } from "@/lib/types";

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "Go", "TypeScript", "PHP 8.5", "SQL", "Bash"],
  },
  {
    category: "Backend",
    items: [
      "FastAPI",
      "Django",
      "Django REST",
      "SQLAlchemy Async",
      "Gin",
      "Chi",
      "Celery",
      "Asynq",
      "SSE",
    ],
  },
  {
    category: "Frontend",
    items: [
      "React",
      "TanStack Start",
      "TanStack Query",
      "Vite",
      "Tailwind",
      "shadcn/ui",
      "Radix",
    ],
  },
  {
    category: "Data & Messaging",
    items: ["PostgreSQL", "MySQL", "Redis", "MongoDB", "RabbitMQ", "PgBouncer"],
  },
  {
    category: "AI & Security",
    items: [
      "Anthropic / OpenAI",
      "Tool Orchestration",
      "PII Redaction",
      "Prompt Guards",
      "OCR",
      "RBAC",
      "HMAC / SigV4",
    ],
  },
  {
    category: "Cloud & Edge",
    items: [
      "AWS EC2 · Lambda · VPC",
      "S3 · EventBridge",
      "Cloudflare R2",
      "K3s / Kubernetes",
      "Nginx (njs)",
      "Docker",
    ],
  },
  {
    category: "IaC & Delivery",
    items: [
      "Pulumi",
      "Terraform",
      "Ansible",
      "GitHub Actions",
      "Dokploy",
      "Docker Swarm",
    ],
  },
  {
    category: "Observability & Design",
    items: [
      "OpenTelemetry",
      "Grafana",
      "Tempo",
      "Loki",
      "Prometheus",
      "CloudWatch",
      "Strangler-Fig",
      "Contract-First APIs",
    ],
  },
];
