import type { SkillGroup } from "@/lib/types";

export const skills: SkillGroup[] = [
  {
    category: "Languages",
    items: ["Python", "Go", "TypeScript", "SQL", "Bash"],
  },
  {
    category: "Backend",
    items: ["FastAPI", "Django", "Django REST", "Gin", "Chi", "Asynq", "Celery"],
  },
  {
    category: "Frontend",
    items: ["React", "Vite", "Tailwind", "shadcn/ui", "TanStack Query", "Radix"],
  },
  {
    category: "Data",
    items: ["PostgreSQL", "Redis", "MongoDB", "RabbitMQ", "PgBouncer"],
  },
  {
    category: "Cloud & Infra",
    items: [
      "AWS EC2",
      "Lambda",
      "VPC",
      "EventBridge",
      "S3",
      "CloudWatch",
      "IAM",
      "K3s / Kubernetes",
      "Docker",
      "Nginx",
    ],
  },
  {
    category: "IaC & Automation",
    items: ["Pulumi", "Terraform", "Ansible", "GitHub Actions", "Docker Swarm"],
  },
  {
    category: "Observability",
    items: [
      "OpenTelemetry",
      "Grafana",
      "Tempo",
      "Loki",
      "Prometheus",
      "CloudWatch",
    ],
  },
  {
    category: "Practices",
    items: ["Microservices", "Distributed Systems", "Blue/Green", "Fault Tolerance"],
  },
];