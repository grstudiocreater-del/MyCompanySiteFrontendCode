import type { FaqItem } from "@/types/common";

export type TechnologyPageData = {
  slug:
    | "react-native"
    | "flutter"
    | "nextjs"
    | "golang"
    | "nodejs"
    | "android-development"
    | "backend-development";
  name: string;
  eyebrow: string;
  tagline: string;
  overview: string;
  whatWeBuild: string[];
  useCases: string[];
  capabilities: string[];
  relevantProjectSlugs: string[];
  faqs: FaqItem[];
};

export const technologies: TechnologyPageData[] = [
  {
    slug: "react-native",
    name: "React Native Development",
    eyebrow: "Cross-Platform Mobile",
    tagline: "Single-codebase iOS and Android apps with native-grade performance.",
    overview:
      "We engineer React Native applications in TypeScript with native bridge modules, smooth animations, real-time WebSocket pipelines, and offline-resilient state.",
    whatWeBuild: [
      "Two-sided marketplaces and on-demand dispatch apps",
      "Real-time GPS tracking and Google Maps integrations",
      "Consumer mobile apps with push notifications and payments",
    ],
    useCases: [
      "Launching simultaneously on iOS and Android with shared business logic",
      "Real-time logistics, roadside assistance, and delivery platforms",
      "Rapid MVP iteration without maintaining two separate mobile codebases",
    ],
    capabilities: ["TypeScript", "Redux Toolkit", "Socket.IO", "Google Maps", "Reanimated", "Native Modules"],
    relevantProjectSlugs: ["stuc", "buyngo"],
    faqs: [
      {
        question: "Can React Native handle real-time maps and background location?",
        answer:
          "Yes. We pair React Native with native location services and WebSocket pipelines (such as Socket.IO) for smooth live tracking.",
      },
      {
        question: "Can you integrate native Swift or Kotlin modules when needed?",
        answer:
          "Yes. Whenever hardware or OS APIs require native code, our team writes custom iOS/Android bridges cleanly.",
      },
    ],
  },
  {
    slug: "flutter",
    name: "Flutter Development",
    eyebrow: "Cross-Platform UI",
    tagline: "High-FPS multi-platform mobile and embedded experiences in Dart.",
    overview:
      "Our team builds expressive, pixel-consistent Flutter applications for iOS, Android, and desktop from a unified Dart codebase.",
    whatWeBuild: [
      "Custom-branded consumer and SaaS companion mobile apps",
      "Interactive dashboards, media players, and utility apps",
      "Offline-capable field and retail applications",
    ],
    useCases: [
      "Products requiring custom animations and identical UI across iOS & Android",
      "Fast cross-platform rollouts with strong type safety in Dart",
    ],
    capabilities: ["Dart", "Flutter", "Bloc / Riverpod", "REST & GraphQL", "Firebase", "Platform Channels"],
    relevantProjectSlugs: ["stuc"],
    faqs: [
      {
        question: "When should we pick Flutter vs. React Native?",
        answer:
          "Flutter shines when you want custom pixel-identical UI across platforms; React Native is great if your team already shares TypeScript/React across web and mobile.",
      },
    ],
  },
  {
    slug: "nextjs",
    name: "Next.js Web Development",
    eyebrow: "Modern Web & Edge",
    tagline: "Fast, SEO-ready web platforms, SaaS dashboards, and edge applications.",
    overview:
      "We build modern Next.js App Router applications with React, TypeScript, Tailwind CSS, server-rendered APIs, and global edge deployment on Cloudflare Workers or Vercel.",
    whatWeBuild: [
      "High-converting company websites and product showcases",
      "Multi-tenant SaaS dashboards and admin portals",
      "Full-stack web apps with server actions, auth, and payments",
    ],
    useCases: [
      "Search-optimized marketing sites with sub-second page loads",
      "Customer portals, booking systems, and analytics dashboards",
    ],
    capabilities: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "SEO & Schema"],
    relevantProjectSlugs: [],
    faqs: [
      {
        question: "Can Next.js run on Cloudflare Workers?",
        answer:
          "Yes—this website itself runs on Next.js 16 + @opennextjs/cloudflare on Cloudflare Workers.",
      },
    ],
  },
  {
    slug: "golang",
    name: "Go (Golang) Engineering",
    eyebrow: "High-Concurrency Backend",
    tagline: "Fast, low-footprint microservices, APIs, and real-time backends.",
    overview:
      "Our backend engineers use Go for high-throughput APIs, concurrent workers, real-time messaging/dispatch services, and cloud-native microservices.",
    whatWeBuild: [
      "High-concurrency REST and gRPC microservices",
      "Real-time event processors and webhook pipelines",
      "Lightweight containerized backend services",
    ],
    useCases: [
      "Latency-sensitive APIs handling high concurrent connections",
      "Cost-efficient cloud services with small memory footprints",
    ],
    capabilities: ["Go", "gRPC & REST", "PostgreSQL", "Redis", "Docker", "Microservices"],
    relevantProjectSlugs: [],
    faqs: [
      {
        question: "When do you recommend Go over Node.js or Python?",
        answer:
          "Go is ideal for CPU-efficient, high-concurrency services, background workers, and strict low-latency APIs.",
      },
    ],
  },
  {
    slug: "nodejs",
    name: "Node.js Development",
    eyebrow: "Full-Stack JavaScript",
    tagline: "Scalable REST APIs, real-time WebSocket servers, and TypeScript backends.",
    overview:
      "We build maintainable TypeScript & Node.js backends for mobile apps, SaaS platforms, real-time dispatch engines, and third-party integrations.",
    whatWeBuild: [
      "REST and GraphQL APIs for mobile and web clients",
      "Socket.IO real-time servers for chat, dispatch, and live tracking",
      "Payment, email, and webhook automation backends",
    ],
    useCases: [
      "Unified TypeScript codebases shared between frontend and backend",
      "Real-time marketplaces and collaborative web apps",
    ],
    capabilities: ["Node.js", "TypeScript", "Socket.IO", "Express / Fastify", "PostgreSQL", "MongoDB"],
    relevantProjectSlugs: ["buyngo", "stuc"],
    faqs: [
      {
        question: "Can Node.js scale for real-time mobile apps?",
        answer:
          "Yes. With TypeScript, Redis pub/sub, and clean database indexing, Node.js handles real-time WebSocket workloads reliably.",
      },
    ],
  },
  {
    slug: "android-development",
    name: "Native Android Development",
    eyebrow: "Kotlin & Jetpack Compose",
    tagline: "Zero-jank native Android apps built for Google Play.",
    overview:
      "We design and ship native Android applications in Kotlin and Jetpack Compose—backed by our own published Google Play apps and production client work.",
    whatWeBuild: [
      "Consumer apps in Kotlin, Jetpack Compose, and Material 3",
      "Media & streaming players (ExoPlayer, PiP, Android TV)",
      "Offline-first apps, Play Billing subscriptions, and on-device AI",
    ],
    useCases: [
      "Apps needing deep hardware telemetry, background services, or media decoding",
      "Google Play launches, closed-testing tracks, and Play Billing integration",
    ],
    capabilities: ["Kotlin", "Jetpack Compose", "Hilt", "ExoPlayer", "Play Billing", "Room / Offline"],
    relevantProjectSlugs: ["japan-like-a-local", "byafrik"],
    faqs: [
      {
        question: "Do you handle Google Play Store preparation and closed testing?",
        answer:
          "Yes. We build and ship our own Google Play apps and handle signing, closed-testing tracks, and Play Billing setup.",
      },
    ],
  },
  {
    slug: "backend-development",
    name: "Backend & API Development",
    eyebrow: "Multi-Language Systems",
    tagline: "Reliable databases, APIs, and cloud infrastructure in the stack that fits.",
    overview:
      "Our engineering team designs clean data models, secure authentication, and scalable APIs across Node.js, Python, Go, Java (Spring Boot), C# / .NET, and PHP.",
    whatWeBuild: [
      "Secure REST & GraphQL APIs with role-based access control",
      "Database architecture (PostgreSQL, MySQL, MongoDB, Redis, D1)",
      "Cloud deployments on AWS, GCP, Cloudflare Workers, and Docker",
    ],
    useCases: [
      "Powering mobile and web apps from a single reliable API layer",
      "Integrating payments, maps, notifications, and third-party services",
    ],
    capabilities: ["Node.js", "Python", "Go", "Java / .NET", "PostgreSQL", "Cloudflare / AWS"],
    relevantProjectSlugs: ["buyngo"],
    faqs: [
      {
        question: "Are we locked into one backend language?",
        answer:
          "No. Our team works across Node.js, Python, Go, Java, .NET, and PHP so we can match your existing stack or pick the best fit.",
      },
    ],
  },
];

export function getTechnology(slug: string) {
  return technologies.find((tech) => tech.slug === slug);
}
