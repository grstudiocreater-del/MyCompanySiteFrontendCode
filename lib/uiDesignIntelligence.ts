import { getThemeDefaults, type UiBlock, type UiProjectSpec, type UiScreen } from "@/lib/uiGeneratorSchema";

export type DesignDirectionId =
  | "minimal-clean"
  | "modern-saas"
  | "premium-enterprise"
  | "luxury"
  | "editorial"
  | "creative-portfolio"
  | "fintech"
  | "healthcare"
  | "ecommerce"
  | "dashboard-focused"
  | "glass-inspired"
  | "brutalist"
  | "material-inspired"
  | "nordic-frost"
  | "cyberpunk-neon"
  | "warm-terracotta";

export type DesignDirection = {
  id: DesignDirectionId;
  name: string;
  tagline: string;
  summary: string;
  previewSwatches: [string, string, string];
};

export const DESIGN_DIRECTIONS: DesignDirection[] = [
  {
    id: "minimal-clean",
    name: "Minimalist",
    tagline: "Airy whitespace · Light canvas · Flat borders",
    summary: "Spacious layout with monochrome surfaces, crisp indigo CTA, and topbar navigation.",
    previewSwatches: ["#F8FAFC", "#0F172A", "#4F46E5"],
  },
  {
    id: "modern-saas",
    name: "Modern SaaS",
    tagline: "Dark slate · Electric indigo · Balanced cards",
    summary: "Signature SaaS workspace with sidebar navigation, soft shadows, and cyan accents.",
    previewSwatches: ["#080A0F", "#555BFF", "#65D9E8"],
  },
  {
    id: "premium-enterprise",
    name: "Premium Enterprise",
    tagline: "High-density · Structured tables · Crisp corners",
    summary: "Compact enterprise information hierarchy with sharp geometry and outline buttons.",
    previewSwatches: ["#090D16", "#2563EB", "#94A3B8"],
  },
  {
    id: "luxury",
    name: "Luxury",
    tagline: "Obsidian & champagne gold · Serif · Spacious",
    summary: "Refined dark obsidian palette with warm gold accents and editorial serif typography.",
    previewSwatches: ["#090807", "#D4AF37", "#F5F0E6"],
  },
  {
    id: "editorial",
    name: "Editorial",
    tagline: "Serif headings · Generous rhythm · Warm paper",
    summary: "Publication-grade typography and calm reading rhythm for content & brand concepts.",
    previewSwatches: ["#FAF8F5", "#1C1917", "#B45309"],
  },
  {
    id: "creative-portfolio",
    name: "Creative Portfolio",
    tagline: "Pill geometry · Vibrant violet · Elevated depth",
    summary: "Expressive rounded containers, bold contrast, and elevated card depth.",
    previewSwatches: ["#0D0914", "#A855F7", "#EC4899"],
  },
  {
    id: "fintech",
    name: "Fintech",
    tagline: "Tabular mono · Emerald deltas · High contrast",
    summary: "Precision financial UI with tabular monospace metrics and clean ledger separation.",
    previewSwatches: ["#070B12", "#10B981", "#38BDF8"],
  },
  {
    id: "healthcare",
    name: "Healthcare",
    tagline: "Calm clinical sky · Accessible contrast · Clean forms",
    summary: "Trustworthy light clinical palette with generous touch targets and clear hierarchy.",
    previewSwatches: ["#F0F9FF", "#0284C7", "#0D9488"],
  },
  {
    id: "ecommerce",
    name: "E-Commerce",
    tagline: "Crisp product cards · Warm coral CTA · Topbar",
    summary: "Conversion-focused storefront styling with high-contrast product cards and soft pills.",
    previewSwatches: ["#FFFFFF", "#F97316", "#18181B"],
  },
  {
    id: "dashboard-focused",
    name: "Dashboard-Focused",
    tagline: "Compact KPIs · Sidebar nav · Data-first",
    summary: "Optimized for analytics, operations, and multi-panel workflows with compact spacing.",
    previewSwatches: ["#0B0F19", "#10B981", "#38BDF8"],
  },
  {
    id: "glass-inspired",
    name: "Glass-Inspired",
    tagline: "Translucent slate · Cyan glow · Soft rounded",
    summary: "Layered translucent surfaces with subtle borders and luminous cyan highlights.",
    previewSwatches: ["#090D1A", "#38BDF8", "#818CF8"],
  },
  {
    id: "brutalist",
    name: "Brutalist",
    tagline: "Sharp 0px corners · High-contrast mono · Flat",
    summary: "Stark, zero-radius architectural layout with raw monospace typography and solid blocks.",
    previewSwatches: ["#FAFAFA", "#000000", "#EF4444"],
  },
  {
    id: "material-inspired",
    name: "Material-Inspired",
    tagline: "Elevated surfaces · Soft pills · Balanced grid",
    summary: "Tonal surface elevation, friendly pill buttons, and clear visual hierarchy.",
    previewSwatches: ["#F4F6FB", "#3B82F6", "#6366F1"],
  },
  {
    id: "nordic-frost",
    name: "Nordic Frost",
    tagline: "Cool slate ice · Crisp teal · Minimal air",
    summary: "Scandinavian light palette with cool frost surfaces and calm teal accents.",
    previewSwatches: ["#F1F5F9", "#0F766E", "#334155"],
  },
  {
    id: "cyberpunk-neon",
    name: "Cyberpunk Neon",
    tagline: "Pitch obsidian · Electric lime & magenta · Mono",
    summary: "High-energy dark neon aesthetic with sharp edges and monospace typography.",
    previewSwatches: ["#050508", "#22D3EE", "#F43F5E"],
  },
  {
    id: "warm-terracotta",
    name: "Warm Terracotta",
    tagline: "Cream linen · Earthy clay · Editorial serif",
    summary: "Organic warm studio palette suited for hospitality, wellness, and boutique brands.",
    previewSwatches: ["#FDF8F3", "#C2410C", "#78350F"],
  },
];

export const COLOR_PALETTE_PRESETS: Array<{
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}> = [
  { name: "GR Indigo", primary: "#555BFF", secondary: "#65D9E8", accent: "#A477FF" },
  { name: "Emerald", primary: "#10B981", secondary: "#38BDF8", accent: "#34D399" },
  { name: "Sunset", primary: "#F97316", secondary: "#EC4899", accent: "#F59E0B" },
  { name: "Violet", primary: "#8B5CF6", secondary: "#06B6D4", accent: "#C084FC" },
  { name: "Ocean", primary: "#0284C7", secondary: "#0D9488", accent: "#38BDF8" },
  { name: "Rose Gold", primary: "#E11D48", secondary: "#D97706", accent: "#FB7185" },
];

/**
 * Applies a coherent structural + design-system direction while preserving all screens and user content.
 */
export function applyDesignDirection(spec: UiProjectSpec, directionId: DesignDirectionId): UiProjectSpec {
  const next: UiProjectSpec = JSON.parse(JSON.stringify(spec)) as UiProjectSpec;

  switch (directionId) {
    case "minimal-clean":
      next.theme = {
        ...next.theme,
        mode: "light",
        ...getThemeDefaults("light"),
        primaryColor: "#4F46E5",
        secondaryColor: "#0EA5E9",
        borderRadius: "rounded",
        fontFamily: "sans",
        fontSize: "standard",
        spacing: "spacious",
        buttonVariant: "solid",
        shadowStyle: "none",
        cardVariant: "bordered",
        navigationStyle: "topbar",
      };
      break;
    case "modern-saas":
      next.theme = {
        ...next.theme,
        mode: "dark",
        ...getThemeDefaults("dark"),
        primaryColor: "#555BFF",
        secondaryColor: "#65D9E8",
        borderRadius: "rounded",
        fontFamily: "sans",
        fontSize: "standard",
        spacing: "comfortable",
        buttonVariant: "solid",
        shadowStyle: "subtle",
        cardVariant: "bordered",
        navigationStyle: next.screens.length >= 4 ? "sidebar" : "topbar",
      };
      break;
    case "premium-enterprise":
      next.theme = {
        ...next.theme,
        mode: "dark",
        backgroundColor: "#090D16",
        surfaceColor: "#111827",
        textColor: "#F1F5F9",
        borderColor: "#1E293B",
        primaryColor: "#2563EB",
        secondaryColor: "#38BDF8",
        borderRadius: "sharp",
        fontFamily: "sans",
        fontSize: "compact",
        spacing: "compact",
        buttonVariant: "outline",
        shadowStyle: "none",
        cardVariant: "bordered",
        navigationStyle: "sidebar",
      };
      break;
    case "luxury":
      next.theme = {
        ...next.theme,
        mode: "dark",
        backgroundColor: "#090807",
        surfaceColor: "#141210",
        textColor: "#F5F0E6",
        borderColor: "#2E2820",
        primaryColor: "#D4AF37",
        secondaryColor: "#A8893A",
        borderRadius: "sharp",
        fontFamily: "serif",
        fontSize: "large",
        spacing: "spacious",
        buttonVariant: "outline",
        shadowStyle: "none",
        cardVariant: "bordered",
        navigationStyle: "topbar",
      };
      break;
    case "editorial":
      next.theme = {
        ...next.theme,
        mode: "light",
        backgroundColor: "#FAF8F5",
        surfaceColor: "#FFFFFF",
        textColor: "#1C1917",
        borderColor: "#E7E5E4",
        primaryColor: "#B45309",
        secondaryColor: "#0F766E",
        borderRadius: "sharp",
        fontFamily: "serif",
        fontSize: "large",
        spacing: "spacious",
        buttonVariant: "soft",
        shadowStyle: "none",
        cardVariant: "flat",
        navigationStyle: "topbar",
      };
      break;
    case "creative-portfolio":
      next.theme = {
        ...next.theme,
        mode: "dark",
        backgroundColor: "#0D0914",
        surfaceColor: "#191229",
        textColor: "#F5F3FF",
        borderColor: "#2E1F47",
        primaryColor: "#A855F7",
        secondaryColor: "#EC4899",
        borderRadius: "pill",
        fontFamily: "sans",
        fontSize: "standard",
        spacing: "comfortable",
        buttonVariant: "solid",
        shadowStyle: "elevated",
        cardVariant: "elevated",
        navigationStyle: "topbar",
      };
      break;
    case "fintech":
      next.theme = {
        ...next.theme,
        mode: "dark",
        backgroundColor: "#070B12",
        surfaceColor: "#0F1624",
        textColor: "#E2E8F0",
        borderColor: "#1E293B",
        primaryColor: "#10B981",
        secondaryColor: "#38BDF8",
        borderRadius: "rounded",
        fontFamily: "mono",
        fontSize: "compact",
        spacing: "compact",
        buttonVariant: "solid",
        shadowStyle: "subtle",
        cardVariant: "bordered",
        navigationStyle: "sidebar",
      };
      break;
    case "healthcare":
      next.theme = {
        ...next.theme,
        mode: "light",
        backgroundColor: "#F0F9FF",
        surfaceColor: "#FFFFFF",
        textColor: "#0F172A",
        borderColor: "#BAE6FD",
        primaryColor: "#0284C7",
        secondaryColor: "#0D9488",
        borderRadius: "rounded",
        fontFamily: "sans",
        fontSize: "standard",
        spacing: "comfortable",
        buttonVariant: "solid",
        shadowStyle: "subtle",
        cardVariant: "bordered",
        navigationStyle: "sidebar",
      };
      break;
    case "ecommerce":
      next.theme = {
        ...next.theme,
        mode: "light",
        backgroundColor: "#FFFFFF",
        surfaceColor: "#F8FAFC",
        textColor: "#18181B",
        borderColor: "#E4E4E7",
        primaryColor: "#F97316",
        secondaryColor: "#18181B",
        borderRadius: "pill",
        fontFamily: "sans",
        fontSize: "standard",
        spacing: "comfortable",
        buttonVariant: "solid",
        shadowStyle: "subtle",
        cardVariant: "elevated",
        navigationStyle: "topbar",
      };
      break;
    case "dashboard-focused":
      next.theme = {
        ...next.theme,
        mode: "dark",
        backgroundColor: "#0B0F19",
        surfaceColor: "#131A2A",
        textColor: "#E2E8F0",
        borderColor: "#23304A",
        primaryColor: "#10B981",
        secondaryColor: "#38BDF8",
        borderRadius: "rounded",
        fontFamily: "mono",
        fontSize: "compact",
        spacing: "compact",
        buttonVariant: "solid",
        shadowStyle: "subtle",
        cardVariant: "bordered",
        navigationStyle: "sidebar",
      };
      break;
    case "glass-inspired":
      next.theme = {
        ...next.theme,
        mode: "dark",
        backgroundColor: "#090D1A",
        surfaceColor: "#131B2E",
        textColor: "#F1F5F9",
        borderColor: "#283554",
        primaryColor: "#38BDF8",
        secondaryColor: "#818CF8",
        borderRadius: "rounded",
        fontFamily: "sans",
        fontSize: "standard",
        spacing: "spacious",
        buttonVariant: "soft",
        shadowStyle: "elevated",
        cardVariant: "elevated",
        navigationStyle: "topbar",
      };
      break;
    case "brutalist":
      next.theme = {
        ...next.theme,
        mode: "light",
        backgroundColor: "#FAFAFA",
        surfaceColor: "#FFFFFF",
        textColor: "#000000",
        borderColor: "#000000",
        primaryColor: "#EF4444",
        secondaryColor: "#000000",
        borderRadius: "sharp",
        fontFamily: "mono",
        fontSize: "standard",
        spacing: "compact",
        buttonVariant: "solid",
        shadowStyle: "none",
        cardVariant: "bordered",
        navigationStyle: "topbar",
      };
      break;
    case "material-inspired":
      next.theme = {
        ...next.theme,
        mode: "light",
        backgroundColor: "#F4F6FB",
        surfaceColor: "#FFFFFF",
        textColor: "#1E293B",
        borderColor: "#DCE3F0",
        primaryColor: "#3B82F6",
        secondaryColor: "#6366F1",
        borderRadius: "pill",
        fontFamily: "sans",
        fontSize: "standard",
        spacing: "comfortable",
        buttonVariant: "solid",
        shadowStyle: "elevated",
        cardVariant: "elevated",
        navigationStyle: next.screens.length >= 4 ? "sidebar" : "topbar",
      };
      break;
    case "nordic-frost":
      next.theme = {
        ...next.theme,
        mode: "light",
        backgroundColor: "#F1F5F9",
        surfaceColor: "#FFFFFF",
        textColor: "#0F172A",
        borderColor: "#CBD5E1",
        primaryColor: "#0F766E",
        secondaryColor: "#334155",
        borderRadius: "rounded",
        fontFamily: "sans",
        fontSize: "standard",
        spacing: "spacious",
        buttonVariant: "solid",
        shadowStyle: "subtle",
        cardVariant: "bordered",
        navigationStyle: "topbar",
      };
      break;
    case "cyberpunk-neon":
      next.theme = {
        ...next.theme,
        mode: "dark",
        backgroundColor: "#050508",
        surfaceColor: "#0D0E14",
        textColor: "#F8FAFC",
        borderColor: "#1E293B",
        primaryColor: "#22D3EE",
        secondaryColor: "#F43F5E",
        borderRadius: "sharp",
        fontFamily: "mono",
        fontSize: "compact",
        spacing: "compact",
        buttonVariant: "outline",
        shadowStyle: "elevated",
        cardVariant: "bordered",
        navigationStyle: "sidebar",
      };
      break;
    case "warm-terracotta":
      next.theme = {
        ...next.theme,
        mode: "light",
        backgroundColor: "#FDF8F3",
        surfaceColor: "#FFFFFF",
        textColor: "#292524",
        borderColor: "#E7E5E4",
        primaryColor: "#C2410C",
        secondaryColor: "#78350F",
        borderRadius: "rounded",
        fontFamily: "serif",
        fontSize: "large",
        spacing: "spacious",
        buttonVariant: "soft",
        shadowStyle: "subtle",
        cardVariant: "bordered",
        navigationStyle: "topbar",
      };
      break;
  }

  next.updatedAt = new Date().toISOString();
  return next;
}

export type CreativeDirectorPlan = {
  productType: string;
  audience: string;
  userJourney: string;
  navigationStrategy: string;
  visualDirection: string;
  avoidPatterns: string[];
};

export function buildCreativeDirectorPlan(spec: UiProjectSpec): CreativeDirectorPlan {
  const screenFlow = spec.screens.slice(0, 4).map((s) => s.name).join(" → ");
  return {
    productType: spec.analysis.category,
    audience: spec.targetAudience,
    userJourney: screenFlow || "Discovery → Core Workflow → Account",
    navigationStrategy: `${spec.theme.navigationStyle} navigation adapted for ${spec.platform} (${spec.screens.length} connected screens)`,
    visualDirection: `${spec.theme.mode} surface · ${spec.theme.fontFamily} typography · ${spec.theme.spacing} density`,
    avoidPatterns: [
      "Avoid generic identical card stacks without clear hierarchy",
      "Avoid unlabelled forms or missing empty/demo states",
      "Avoid overflowing topbars when screens exceed 4 routes",
    ],
  };
}

export type DesignSuggestion = {
  id: string;
  category: "Hierarchy" | "Navigation" | "Contrast" | "Responsive" | "Consistency";
  priority: "High" | "Medium" | "Low";
  severity: "good" | "tip";
  message: string;
  rationale: string;
  fixLabel?: string;
  applyFix?: (spec: UiProjectSpec) => UiProjectSpec;
};

export type DesignQualityReport = {
  overallLabel: "Strong" | "Solid — Minor Refinements Suggested" | "Needs Refinement";
  strongAreas: string[];
  weakAreas: string[];
  suggestions: DesignSuggestion[];
};

/**
 * Evaluates a generated UI specification against UX, hierarchy, contrast, cross-page consistency, and responsive best practices.
 */
export function evaluateDesignQuality(spec: UiProjectSpec, activeScreen: UiScreen): DesignQualityReport {
  const suggestions: DesignSuggestion[] = [];
  const strongAreas: string[] = [];
  const weakAreas: string[] = [];

  if (spec.screens.length >= 5 && spec.theme.navigationStyle === "topbar") {
    weakAreas.push("Topbar navigation is crowded for 5+ screens");
    suggestions.push({
      id: "nav-sidebar",
      category: "Navigation",
      priority: "High",
      severity: "tip",
      message: `${spec.screens.length} screens in a topbar can wrap awkwardly on smaller laptops.`,
      rationale: "Sidebar navigation scales cleanly across 5+ routes and preserves horizontal canvas width.",
      fixLabel: "Switch to Sidebar",
      applyFix: (s) => ({ ...s, theme: { ...s.theme, navigationStyle: "sidebar" } }),
    });
  } else {
    strongAreas.push(`Navigation (${spec.theme.navigationStyle}) fits ${spec.screens.length} screens cleanly`);
  }

  if (activeScreen.blocks.length > 6) {
    weakAreas.push(`${activeScreen.name} has high vertical density (${activeScreen.blocks.length} sections)`);
    suggestions.push({
      id: "density-high",
      category: "Hierarchy",
      priority: "Medium",
      severity: "tip",
      message: `${activeScreen.name} has ${activeScreen.blocks.length} sections.`,
      rationale: "Compact spacing reduces scroll fatigue and keeps primary KPIs above the fold.",
      fixLabel: "Use Compact Spacing",
      applyFix: (s) => ({ ...s, theme: { ...s.theme, spacing: "compact" } }),
    });
  } else {
    strongAreas.push(`Balanced section count (${activeScreen.blocks.length}) on ${activeScreen.name}`);
  }

  const sameBg = spec.theme.backgroundColor.toLowerCase() === spec.theme.surfaceColor.toLowerCase();
  if (sameBg) {
    weakAreas.push("Canvas and card surface share the same background hex");
    suggestions.push({
      id: "contrast-surface",
      category: "Contrast",
      priority: "High",
      severity: "tip",
      message: "Canvas and surface colors are identical.",
      rationale: "Separating background and surface elevation improves figure-ground contrast and readability.",
      fixLabel: "Restore Surface Contrast",
      applyFix: (s) => ({
        ...s,
        theme: { ...s.theme, ...getThemeDefaults(s.theme.mode) },
      }),
    });
  } else {
    strongAreas.push("Clear surface-to-background contrast separation");
  }

  // Cross-page consistency check: check if blocks have mixed custom alignment/padding overrides
  const hasMixedOverrides = spec.screens.some((scr) =>
    scr.blocks.some((b) => b.align === "center" || b.padding === "lg" || b.padding === "sm"),
  );
  if (hasMixedOverrides) {
    weakAreas.push("Some blocks use custom alignment/padding overrides");
    suggestions.push({
      id: "consistency-normalize",
      category: "Consistency",
      priority: "Low",
      severity: "tip",
      message: "Detected per-block alignment or padding overrides across screens.",
      rationale: "Normalizing block alignment and padding ensures uniform rhythm across every page.",
      fixLabel: "Normalize All Screens",
      applyFix: (s) => ({
        ...s,
        screens: s.screens.map((scr) => ({
          ...scr,
          blocks: scr.blocks.map((b) => ({ ...b, align: "left", padding: "md" })),
        })),
      }),
    });
  } else {
    strongAreas.push("Consistent alignment & padding across all generated screens");
  }

  const tipCount = suggestions.filter((s) => s.severity === "tip").length;
  const overallLabel =
    tipCount === 0
      ? "Strong"
      : tipCount === 1
        ? "Solid — Minor Refinements Suggested"
        : "Needs Refinement";

  return { overallLabel, strongAreas, weakAreas, suggestions };
}

export type OneClickImprovementId =
  | "hierarchy"
  | "premium"
  | "spacing"
  | "alignment"
  | "typography"
  | "mobile"
  | "simplify"
  | "accessibility";

export const ONE_CLICK_IMPROVEMENTS: Array<{
  id: OneClickImprovementId;
  label: string;
  rationale: string;
}> = [
  { id: "hierarchy", label: "Improve Visual Hierarchy", rationale: "Elevates primary CTAs and organizes navigation by screen count." },
  { id: "premium", label: "Make It More Premium", rationale: "Refines surface elevation, subtle shadows, and balanced spacing." },
  { id: "spacing", label: "Improve Spacing", rationale: "Sets comfortable breathing room and uniform section padding." },
  { id: "alignment", label: "Fix Alignment", rationale: "Normalizes all blocks across every screen to clean left alignment." },
  { id: "typography", label: "Improve Typography", rationale: "Applies clean sans typography with balanced standard scale." },
  { id: "mobile", label: "Improve Mobile Experience", rationale: "Adapts navigation to mobile-friendly bottom-tabs and full-width blocks." },
  { id: "simplify", label: "Simplify Layout", rationale: "Reduces visual clutter on the active screen while keeping core workflow." },
  { id: "accessibility", label: "Improve Accessibility", rationale: "Enforces high-contrast surfaces, solid buttons, and readable font scale." },
];

export function applyOneClickImprovement(
  spec: UiProjectSpec,
  activeScreenId: string,
  improvementId: OneClickImprovementId,
): UiProjectSpec {
  const next: UiProjectSpec = JSON.parse(JSON.stringify(spec)) as UiProjectSpec;

  switch (improvementId) {
    case "hierarchy":
      next.theme.navigationStyle = next.screens.length >= 4 ? "sidebar" : "topbar";
      next.theme.buttonVariant = "solid";
      next.theme.shadowStyle = "subtle";
      break;
    case "premium":
      next.theme.shadowStyle = "elevated";
      next.theme.cardVariant = "bordered";
      next.theme.spacing = "comfortable";
      next.theme.borderRadius = "rounded";
      break;
    case "spacing":
      next.theme.spacing = "comfortable";
      next.screens = next.screens.map((scr) => ({
        ...scr,
        blocks: scr.blocks.map((b) => ({ ...b, padding: "md" })),
      }));
      break;
    case "alignment":
      next.screens = next.screens.map((scr) => ({
        ...scr,
        blocks: scr.blocks.map((b) => ({ ...b, align: "left", span: b.type === "Input" || b.type === "Dropdown" ? b.span : "full" })),
      }));
      break;
    case "typography":
      next.theme.fontFamily = "sans";
      next.theme.fontSize = "standard";
      break;
    case "mobile":
      next.theme.navigationStyle = "bottom-tabs";
      next.screens = next.screens.map((scr) => ({
        ...scr,
        blocks: scr.blocks.map((b) => ({ ...b, span: "full" })),
      }));
      break;
    case "simplify":
      next.screens = next.screens.map((scr) =>
        scr.id === activeScreenId && scr.blocks.length > 3
          ? { ...scr, blocks: scr.blocks.slice(0, 3) }
          : scr,
      );
      break;
    case "accessibility":
      Object.assign(next.theme, getThemeDefaults(next.theme.mode));
      next.theme.buttonVariant = "solid";
      next.theme.fontSize = "standard";
      break;
  }

  next.updatedAt = new Date().toISOString();
  return next;
}

export type ComponentActionId = "redesign" | "simplify" | "match-system";

export function applyComponentIntelligence(
  block: UiBlock,
  action: ComponentActionId,
): UiBlock {
  const next: UiBlock = JSON.parse(JSON.stringify(block)) as UiBlock;
  if (action === "redesign") {
    if (next.type === "Card") {
      next.type = "StatsCard";
      next.metrics = [
        { label: "Primary Metric", value: "94.2%", delta: "+4.1%" },
        { label: "Active Items", value: "1,280", delta: "+12%" },
      ];
    } else if (!next.ctaLabel) {
      next.ctaLabel = "Explore";
    }
    next.padding = "lg";
  } else if (action === "simplify") {
    next.subtitle = undefined;
    next.items = next.items?.slice(0, 3);
    next.align = "left";
    next.padding = "md";
  } else if (action === "match-system") {
    next.align = "left";
    next.padding = "md";
    next.variant = "default";
    next.visibility = "all";
  }
  return next;
}
