export type ArchitectureNode = {
  id: string;
  layer: "Frontend" | "Backend" | "Database" | "Caching" | "Infrastructure";
  name: string;
  responsibility: string;
  connectsTo: string[];
};

export type ArchitectureBlueprint = {
  id: string;
  title: string;
  summary: string;
  flows: string[];
  nodes: ArchitectureNode[];
};

export const architectureBlueprints: ArchitectureBlueprint[] = [
  {
    id: "mobile",
    title: "Mobile Application Architecture",
    summary: "Offline-first native Android (Kotlin/Compose) or React Native client backed by resilient REST APIs and edge caching.",
    flows: [
      "Client UI -> Local Cache / Repository -> HTTPS REST API -> Primary DB",
      "Push Notifications (FCM/APNs) -> Background Sync Worker -> Local Store",
    ],
    nodes: [
      { id: "mob-ui", layer: "Frontend", name: "Mobile Client (Kotlin / React Native)", responsibility: "Renders 60fps UI, validates user inputs, and persists offline queue.", connectsTo: ["API Gateway"] },
      { id: "mob-cache", layer: "Caching", name: "Local SQLite / Room Cache", responsibility: "Stores offline data, user entitlements, and queued mutations.", connectsTo: ["Mobile Client"] },
      { id: "mob-api", layer: "Backend", name: "API Gateway & Auth Service", responsibility: "Verifies tokens, enforces rate limits, and routes domain requests.", connectsTo: ["Primary Database", "Push Service"] },
      { id: "mob-db", layer: "Database", name: "PostgreSQL / D1", responsibility: "Stores user profiles, transactions, and relational state.", connectsTo: [] },
      { id: "mob-infra", layer: "Infrastructure", name: "CDN + Push Notifications", responsibility: "Delivers media assets globally and dispatches FCM/APNs alerts.", connectsTo: [] },
    ],
  },
  {
    id: "ecommerce",
    title: "E-Commerce Backend Architecture",
    summary: "Transactional order, inventory, and idempotent payment webhook architecture.",
    flows: [
      "Storefront -> Checkout API -> Payment Gateway -> Idempotent Webhook Handler -> Order DB",
      "Catalog Read -> Redis Product Cache -> PostgreSQL Read Replica",
    ],
    nodes: [
      { id: "ec-ui", layer: "Frontend", name: "Web / Mobile Storefront", responsibility: "Catalog browsing, cart state, and secure checkout initiation.", connectsTo: ["Order & Catalog API"] },
      { id: "ec-cache", layer: "Caching", name: "Redis Inventory & Session Cache", responsibility: "Accelerates product lookups and prevents hot-SKU database contention.", connectsTo: [] },
      { id: "ec-api", layer: "Backend", name: "Order & Payment Webhook Service", responsibility: "Reserves inventory atomically and verifies signed payment webhooks.", connectsTo: ["PostgreSQL", "Redis Cache"] },
      { id: "ec-db", layer: "Database", name: "PostgreSQL (ACID)", responsibility: "Enforces transactional inventory counts, orders, and audit trails.", connectsTo: [] },
      { id: "ec-infra", layer: "Infrastructure", name: "Object Storage + Job Queue", responsibility: "Serves product images via CDN and sends async order confirmation emails.", connectsTo: [] },
    ],
  },
  {
    id: "saas",
    title: "SaaS Platform Architecture",
    summary: "Multi-tenant web platform with strict tenant isolation, RBAC, and private document storage.",
    flows: [
      "Browser -> Edge Auth Middleware -> Tenant-Scoped API -> D1 / PostgreSQL",
      "Document Request -> Authorization Check -> Signed R2 Download URL",
    ],
    nodes: [
      { id: "saas-ui", layer: "Frontend", name: "Next.js App Router Portal", responsibility: "Server-rendered shell with interactive tenant workspace islands.", connectsTo: ["Tenant API"] },
      { id: "saas-api", layer: "Backend", name: "RBAC & Tenant-Scoped API", responsibility: "Verifies HTTP-only session and enforces client_id isolation on every query.", connectsTo: ["Tenant DB", "Private R2"] },
      { id: "saas-cache", layer: "Caching", name: "Edge KV Session / Config Cache", responsibility: "Fast edge reads for feature flags and public configuration.", connectsTo: [] },
      { id: "saas-db", layer: "Database", name: "PostgreSQL / Cloudflare D1", responsibility: "Row-scoped projects, milestones, invoices, and audit logs.", connectsTo: [] },
      { id: "saas-infra", layer: "Infrastructure", name: "Private R2 Bucket + Edge CDN", responsibility: "Stores private contracts/PDFs served only via short-lived signed URLs.", connectsTo: [] },
    ],
  },
  {
    id: "realtime",
    title: "Real-Time Application Architecture",
    summary: "Bidirectional WebSocket dispatch, live GPS telemetry, and state reconciliation.",
    flows: [
      "Provider App -> WebSocket Gateway -> Redis Pub/Sub -> Customer App",
      "Reconnect -> Versioned REST Snapshot -> Client State Reconciliation",
    ],
    nodes: [
      { id: "rt-ui", layer: "Frontend", name: "Dual Mobile Clients (Socket.IO)", responsibility: "Streams location telemetry and renders interpolated map markers.", connectsTo: ["WebSocket Cluster"] },
      { id: "rt-api", layer: "Backend", name: "WebSocket & Dispatch Engine", responsibility: "Matches jobs, broadcasts state events, and serves REST snapshots.", connectsTo: ["Redis Pub/Sub", "Dispatch DB"] },
      { id: "rt-cache", layer: "Caching", name: "Redis Pub/Sub & Geo Index", responsibility: "Coordinates active driver locations and cross-node socket broadcasts.", connectsTo: [] },
      { id: "rt-db", layer: "Database", name: "PostgreSQL Event & Job Store", responsibility: "Persists authoritative job lifecycle transitions and receipts.", connectsTo: [] },
      { id: "rt-infra", layer: "Infrastructure", name: "Load Balancer (Sticky / WS) + Maps API", responsibility: "Maintains persistent WebSocket connections and route geometry.", connectsTo: [] },
    ],
  },
  {
    id: "microservices",
    title: "Microservices Architecture",
    summary: "Isolated domain services communicating via typed contracts and asynchronous event queues.",
    flows: [
      "Client -> API Gateway -> Auth / Billing / Core Services",
      "Core Service -> Message Queue -> Notification & Analytics Workers",
    ],
    nodes: [
      { id: "ms-ui", layer: "Frontend", name: "Web & Mobile Clients", responsibility: "Communicates solely with the unified API Gateway.", connectsTo: ["API Gateway"] },
      { id: "ms-api", layer: "Backend", name: "API Gateway + Domain Services (Go / Node / Python)", responsibility: "Routes requests to isolated services by workload fit.", connectsTo: ["Service Databases", "Message Queue"] },
      { id: "ms-cache", layer: "Caching", name: "Distributed Redis Cache", responsibility: "Reduces cross-service read amplification and stores rate-limit counters.", connectsTo: [] },
      { id: "ms-db", layer: "Database", name: "Database-per-Service", responsibility: "Prevents tight schema coupling between independent services.", connectsTo: [] },
      { id: "ms-infra", layer: "Infrastructure", name: "Docker + Message Queue + Health Probes", responsibility: "Orchestrates containers, async retries, and zero-downtime rollouts.", connectsTo: [] },
    ],
  },
];
