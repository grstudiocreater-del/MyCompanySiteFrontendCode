# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary:** Potential clients (founders, businesses, teams) looking to hire a developer or studio for mobile application, web application, or backend/API development.
- **Secondary:** End-users discovering GR Studio Creator's Google Play apps, seeking product support, or requesting access to closed-testing beta tracks.

## Product Purpose

Company website and product showcase for GR Studio Creator, designed to establish engineering credibility and convert visitors into direct client inquiries via WhatsApp (`+91 6283741105`) or the contact form (`grstudiocreater@gmail.com`).

## Positioning

A builder-first product and engineering studio led by Founder & Lead Engineer Govind Rajput — backed by both owned, published Google Play applications (`KidLearn`, `Lumora`, `GR M3U Player Pro`, `TalkBridge`) and production client engineering across React Native, native Android (Kotlin/Jetpack Compose), real-time dispatch systems, and on-device AI.

## Operating Context

- Web application built with Next.js 16 (App Router), React 19, Tailwind CSS v4, and OpenNext deployed on Cloudflare Workers (`grstudiocreaterweb.grstudiocreater.workers.dev`).
- Visitors browse `/`, `/products`, `/products/[slug]`, `/portfolio`, `/services`, `/about`, `/support`, and `/contact`, and can start a conversation from any page using the floating WhatsApp chatbot or `/contact` form.

## Capabilities and Constraints

- **Capabilities:** Multi-page company site, dynamic product detail pages, portfolio & services showcases, Resend-backed `/api/contact` email form, and a zero-cost floating WhatsApp chatbot (`wa.me/916283741105`) with topic selection and page context.
- **Constraints:** Zero-budget external tooling (no paid WhatsApp Cloud API or paid third-party chat SaaS).
- **Undecided:** Custom domain migration (currently on `workers.dev`) and legal entity details (`[EFFECTIVE DATE]`, `[REGISTERED ADDRESS]`, `[JURISDICTION]` placeholders in `lib/brand.ts`).

## Brand Commitments

- **Identity:** `GR Studio Creator` — `grstudiocreater@gmail.com`, WhatsApp `+91 6283741105`.
- **Voice:** Clear over clever, plain language, honest defaults, and respect for user attention (`data/company.ts`).
- **IP Attribution:** Client projects in `data/clientProjects.ts` are explicitly labeled as employee/contractor work owned by their respective client companies (e.g., Paras Technologies) and must never be presented as GR Studio Creator-owned IP.

## Evidence on Hand

- **Owned Apps (`data/products.ts`):** `KidLearn` (production on Google Play: `com.grstudios.kidsgamequiz`), `Lumora` (closed testing: `com.grstudios.chargepulse`), `GR M3U Player Pro` (closed testing: `com.gr.professional.app`), `TalkBridge` (closed testing: `com.gr.studio.talkbridge`), with icons and banners in `public/images/products/`.
- **Client Engineering Portfolio (`data/clientProjects.ts`):** `STUC`, `Japan Like A Local`, `Buy N Go`, and related mobile engineering case studies.
- **Brand Assets:** `public/images/gr-logo.png`, `public/favicon.ico`, `public/images/og-image.png`, and `public/brand/`.
- **Absences:** No verified client testimonials, download/revenue metrics, or finalized legal registration details exist in the repository; future work must not fabricate them.

## Product Principles

1. **Proof through shipped software:** Let real Google Play apps and concrete engineering contributions do the persuading.
2. **Low-friction inquiry:** Make reaching the studio via WhatsApp or email effortless from any page.
3. **Clear over clever:** Use plain language, honest status labels (`production` vs. `closed-testing`), and accurate IP attribution.
4. **Fast, dependable web delivery:** Keep pages lightweight, accessible, and responsive across mobile and desktop.
