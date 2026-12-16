export const skills = {
  ai: [
    "LLM agents",
    "multi-agent systems",
    "Google ADK",
    "LangGraph",
    "MCP",
    "agent evaluation",
    "RAG",
    "LLM observability (Langfuse)",
    "human-in-the-loop design",
    "voice agents",
    "AWS Bedrock",
    "GCP Vertex AI",
  ],
  product: [
    "TypeScript",
    "Python",
    "SQL",
    "React",
    "Next.js",
    "Node.js",
    "Fastify",
    "FastAPI",
    "product analytics (PostHog)",
  ],
  data: [
    "PostgreSQL",
    "Redis (Streams)",
    "MongoDB",
    "DynamoDB",
    "RabbitMQ",
  ],
  cloud: [
    "AWS (Lambda, SQS, EventBridge, S3, RDS)",
    "GCP (Cloud Run, Cloud Functions)",
    "Docker",
    "Kubernetes (GKE)",
    "CI/CD",
    "event-driven and serverless architecture",
  ],
  trust: [
    "Multi-tenant access control",
    "OpenID Connect",
    "passkeys",
    "GDPR",
    "EU AI Act",
  ],
}

export const certifications = [
  "AWS Agentic AI Demonstrated",
  "AWS Serverless Demonstrated",
  "Architecting on AWS",
  "Designing Distributed Systems, Google Cloud",
  "Neural Networks and Deep Learning, DeepLearning.AI",
]

// Personal projects. The text for each key is in en.json.
export const projects: {
  key: string
  name: string
  url: string
  // The project website. Omit it when the project has none.
  site?: string
  stack: string[]
}[] = [
  {
    key: "docreader",
    name: "docreader",
    url: "https://github.com/aesbetancourt/docreader",
    stack: ["TypeScript", "Node.js", "React", "Docker", "OpenCode", "Python", "Document AI"],
  },
  {
    key: "charrette",
    name: "Charrette",
    url: "https://github.com/aesbetancourt/charrette",
    site: "https://aesbetancourt.dev/charrette/",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Excalidraw", "Tiptap"],
  },
  {
    key: "docspawner",
    name: "docspawner",
    url: "https://github.com/aesbetancourt/docspawner",
    site: "https://aesbetancourt.dev/docspawner/",
    stack: ["TypeScript", "Node.js", "Fastify", "Typst", "Docker", "OpenAPI"],
  },
  {
    key: "blueprints",
    name: "Blueprints",
    url: "https://github.com/aesbetancourt/blueprints",
    site: "https://aesbetancourt.dev/blueprints/",
    stack: ["Tauri", "Rust", "React", "TypeScript", "TipTap", "Typst", "Zustand"],
  },
]

export const socialLinks = {
  github: "https://github.com/aesbetancourt",
  linkedin: "https://www.linkedin.com/in/aesbetancourt/",
}

// Headline numbers for each role. Each label is a key under "figures" in en.json.
export const keyFigures = {
  entropy: [
    { value: "25", label: "organizations" },
    { value: "200+", label: "product_users" },
    { value: "−60%", label: "review" },
    { value: "85%", label: "accepted" },
  ],
  vintra: [
    { value: "80k", label: "codebase" },
    { value: "−30%", label: "errors" },
    { value: "3m → 20s", label: "build" },
  ],
  bita_lead: [
    { value: "4", label: "team" },
    { value: "5", label: "apps" },
    { value: "10 → 70%", label: "coverage" },
  ],
  bita_dev: [
    { value: "1M", label: "records" },
  ],
  intelix: [
    { value: "3", label: "systems" },
    { value: "200", label: "users" },
  ],
}
