export type TargetPlatform = "Web" | "Android" | "iOS" | "Responsive";
export type ThemeMode = "dark" | "light";
export type BorderRadiusStyle = "sharp" | "rounded" | "pill";
export type FontSizeScale = "compact" | "standard" | "large";
export type NavigationStyle = "topbar" | "sidebar" | "bottom-tabs";
export type SpacingScale = "compact" | "comfortable" | "spacious";
export type FontFamilyStyle = "sans" | "serif" | "mono";
export type ButtonVariant = "solid" | "soft" | "outline";
export type ShadowStyle = "none" | "subtle" | "elevated";
export type CardVariant = "bordered" | "elevated" | "flat";
export type ResponsiveVisibility = "all" | "desktop-tablet" | "mobile-only";
export type BlockAlignment = "left" | "center";
export type InteractionAction =
  | "navigate"
  | "open-modal"
  | "show-toast"
  | "submit-form"
  | "toggle-visibility"
  | "none";

export type BlockInteraction = {
  action: InteractionAction;
  targetScreenId?: string;
  toastMessage?: string;
  modalTitle?: string;
  modalBody?: string;
};

export type ApprovedComponentType =
  | "Navbar"
  | "Sidebar"
  | "Hero"
  | "StatsCard"
  | "Card"
  | "ProductCard"
  | "ProfileCard"
  | "Chart"
  | "Table"
  | "Tabs"
  | "Form"
  | "Input"
  | "Dropdown"
  | "Badge"
  | "Button"
  | "Pricing"
  | "Footer"
  | "AuthLayout"
  | "Modal";

export type UiMetric = {
  label: string;
  value: string;
  delta?: string;
};

export type UiBlock = {
  id: string;
  type: ApprovedComponentType;
  title: string;
  subtitle?: string;
  items?: string[];
  ctaLabel?: string;
  targetScreenId?: string;
  span?: "full" | "half";
  variant?: "default" | "highlight" | "outline";
  visibility?: ResponsiveVisibility;
  align?: BlockAlignment;
  padding?: "sm" | "md" | "lg";
  interaction?: BlockInteraction;
  columns?: string[];
  rows?: string[][];
  metrics?: UiMetric[];
};

export type UiScreen = {
  id: string;
  name: string;
  route: string;
  description: string;
  blocks: UiBlock[];
};

export type UiThemeConfig = {
  mode: ThemeMode;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  surfaceColor: string;
  textColor: string;
  borderColor: string;
  borderRadius: BorderRadiusStyle;
  fontSize: FontSizeScale;
  fontFamily: FontFamilyStyle;
  spacing: SpacingScale;
  buttonVariant: ButtonVariant;
  shadowStyle?: ShadowStyle;
  cardVariant?: CardVariant;
  navigationStyle: NavigationStyle;
};

export type UiRequirementAnalysis = {
  category: string;
  roles: string[];
  extractedFeatures: string[];
  suggestedMissingFeatures: string[];
  followUpQuestions: string[];
  designSystemNote: string;
};

export type UiProjectSpec = {
  id: string;
  projectName: string;
  description: string;
  platform: TargetPlatform;
  targetAudience: string;
  analysis: UiRequirementAnalysis;
  theme: UiThemeConfig;
  screens: UiScreen[];
  updatedAt?: string;
};

export const APPROVED_COMPONENT_TYPES: ApprovedComponentType[] = [
  "Hero",
  "StatsCard",
  "Card",
  "ProductCard",
  "ProfileCard",
  "Chart",
  "Table",
  "Tabs",
  "Form",
  "Input",
  "Dropdown",
  "Badge",
  "Button",
  "Pricing",
  "AuthLayout",
  "Modal",
  "Footer",
  "Navbar",
  "Sidebar",
];

const APPROVED_TYPES = new Set<ApprovedComponentType>(APPROVED_COMPONENT_TYPES);

export function safeText(val: unknown, fallback = "", max = 240): string {
  if (typeof val !== "string") return fallback;
  return val.replace(/[<>]/g, "").trim().slice(0, max) || fallback;
}

export function safeColor(val: unknown, fallback: string): string {
  if (typeof val === "string" && /^#[0-9a-fA-F]{6}$/.test(val.trim())) return val.trim();
  return fallback;
}

export function getThemeDefaults(mode: ThemeMode): Pick<
  UiThemeConfig,
  "backgroundColor" | "surfaceColor" | "textColor" | "borderColor"
> {
  if (mode === "light") {
    return {
      backgroundColor: "#F8FAFC",
      surfaceColor: "#FFFFFF",
      textColor: "#0F172A",
      borderColor: "#E2E8F0",
    };
  }
  return {
    backgroundColor: "#080A0F",
    surfaceColor: "#141824",
    textColor: "#E8EAF0",
    borderColor: "#262C3D",
  };
}

export function sanitizeSpec(raw: Partial<UiProjectSpec>, fallback: UiProjectSpec): UiProjectSpec {
  const mode: ThemeMode = raw.theme?.mode === "light" ? "light" : raw.theme?.mode === "dark" ? "dark" : fallback.theme.mode;
  const modeDefaults = getThemeDefaults(mode);

  const borderRadius: BorderRadiusStyle =
    raw.theme?.borderRadius === "sharp" || raw.theme?.borderRadius === "pill" || raw.theme?.borderRadius === "rounded"
      ? raw.theme.borderRadius
      : fallback.theme.borderRadius;
  const fontSize: FontSizeScale =
    raw.theme?.fontSize === "compact" || raw.theme?.fontSize === "large" || raw.theme?.fontSize === "standard"
      ? raw.theme.fontSize
      : fallback.theme.fontSize;
  const fontFamily: FontFamilyStyle =
    raw.theme?.fontFamily === "serif" || raw.theme?.fontFamily === "mono" || raw.theme?.fontFamily === "sans"
      ? raw.theme.fontFamily
      : fallback.theme.fontFamily;
  const spacing: SpacingScale =
    raw.theme?.spacing === "compact" || raw.theme?.spacing === "spacious" || raw.theme?.spacing === "comfortable"
      ? raw.theme.spacing
      : fallback.theme.spacing;
  const buttonVariant: ButtonVariant =
    raw.theme?.buttonVariant === "soft" || raw.theme?.buttonVariant === "outline" || raw.theme?.buttonVariant === "solid"
      ? raw.theme.buttonVariant
      : fallback.theme.buttonVariant;
  const navigationStyle: NavigationStyle =
    raw.theme?.navigationStyle === "sidebar" ||
    raw.theme?.navigationStyle === "bottom-tabs" ||
    raw.theme?.navigationStyle === "topbar"
      ? raw.theme.navigationStyle
      : fallback.theme.navigationStyle;

  const screens: UiScreen[] =
    Array.isArray(raw.screens) && raw.screens.length > 0
      ? raw.screens.slice(0, 12).map((s, idx) => ({
          id: safeText(s?.id, `screen-${idx + 1}`, 40),
          name: safeText(s?.name, `Screen ${idx + 1}`, 60),
          route: safeText(s?.route, `/screen-${idx + 1}`, 60),
          description: safeText(s?.description, "Generated application screen.", 180),
          blocks: Array.isArray(s?.blocks)
            ? s.blocks.slice(0, 12).map((b, bIdx) => ({
                id: safeText(b?.id, `blk-${idx}-${bIdx}`, 40),
                type: APPROVED_TYPES.has(b?.type as ApprovedComponentType)
                  ? (b.type as ApprovedComponentType)
                  : "Card",
                title: safeText(b?.title, "Section", 100),
                subtitle: b?.subtitle ? safeText(b.subtitle, "", 200) : undefined,
                items: Array.isArray(b?.items)
                  ? b.items.slice(0, 8).map((item) => safeText(item, "Item", 80))
                  : undefined,
                ctaLabel: b?.ctaLabel ? safeText(b.ctaLabel, "", 40) : undefined,
                targetScreenId: b?.targetScreenId ? safeText(b.targetScreenId, "", 40) : undefined,
                span: b?.span === "half" ? "half" : "full",
                variant: b?.variant === "highlight" || b?.variant === "outline" ? b.variant : "default",
                visibility:
                  b?.visibility === "desktop-tablet" || b?.visibility === "mobile-only"
                    ? b.visibility
                    : "all",
                align: b?.align === "center" ? "center" : "left",
                padding: b?.padding === "sm" || b?.padding === "lg" ? b.padding : "md",
                interaction:
                  b?.interaction && typeof b.interaction === "object"
                    ? {
                        action:
                          b.interaction.action === "navigate" ||
                          b.interaction.action === "open-modal" ||
                          b.interaction.action === "show-toast" ||
                          b.interaction.action === "submit-form" ||
                          b.interaction.action === "toggle-visibility"
                            ? b.interaction.action
                            : "none",
                        targetScreenId: b.interaction.targetScreenId
                          ? safeText(b.interaction.targetScreenId, "", 40)
                          : undefined,
                        toastMessage: b.interaction.toastMessage
                          ? safeText(b.interaction.toastMessage, "", 120)
                          : undefined,
                        modalTitle: b.interaction.modalTitle
                          ? safeText(b.interaction.modalTitle, "", 80)
                          : undefined,
                        modalBody: b.interaction.modalBody
                          ? safeText(b.interaction.modalBody, "", 180)
                          : undefined,
                      }
                    : undefined,
                columns: Array.isArray(b?.columns)
                  ? b.columns.slice(0, 6).map((c) => safeText(c, "Col", 40))
                  : undefined,
                rows: Array.isArray(b?.rows)
                  ? b.rows.slice(0, 6).map((r) =>
                      Array.isArray(r) ? r.slice(0, 6).map((cell) => safeText(cell, "-", 50)) : [],
                    )
                  : undefined,
                metrics: Array.isArray(b?.metrics)
                  ? b.metrics.slice(0, 4).map((m) => ({
                      label: safeText(m?.label, "Metric", 40),
                      value: safeText(m?.value, "0", 30),
                      delta: m?.delta ? safeText(m.delta, "", 20) : undefined,
                    }))
                  : undefined,
              }))
            : [],
        }))
      : fallback.screens;

  return {
    id: safeText(raw.id, fallback.id, 60),
    projectName: safeText(raw.projectName, fallback.projectName, 80),
    description: safeText(raw.description, fallback.description, 500),
    platform:
      raw.platform === "Android" ||
      raw.platform === "iOS" ||
      raw.platform === "Web" ||
      raw.platform === "Responsive"
        ? raw.platform
        : fallback.platform,
    targetAudience: safeText(raw.targetAudience, fallback.targetAudience, 120),
    analysis: {
      category: safeText(raw.analysis?.category, fallback.analysis.category, 80),
      roles:
        Array.isArray(raw.analysis?.roles) && raw.analysis.roles.length > 0
          ? raw.analysis.roles.slice(0, 6).map((r) => safeText(r, "User", 50))
          : fallback.analysis.roles,
      extractedFeatures:
        Array.isArray(raw.analysis?.extractedFeatures) && raw.analysis.extractedFeatures.length > 0
          ? raw.analysis.extractedFeatures.slice(0, 10).map((f) => safeText(f, "Feature", 80))
          : fallback.analysis.extractedFeatures,
      suggestedMissingFeatures:
        Array.isArray(raw.analysis?.suggestedMissingFeatures) &&
        raw.analysis.suggestedMissingFeatures.length > 0
          ? raw.analysis.suggestedMissingFeatures.slice(0, 6).map((f) => safeText(f, "Feature", 80))
          : fallback.analysis.suggestedMissingFeatures,
      followUpQuestions:
        Array.isArray(raw.analysis?.followUpQuestions) && raw.analysis.followUpQuestions.length > 0
          ? raw.analysis.followUpQuestions.slice(0, 5).map((q) => safeText(q, "Question", 140))
          : fallback.analysis.followUpQuestions,
      designSystemNote: safeText(raw.analysis?.designSystemNote, fallback.analysis.designSystemNote, 200),
    },
    theme: {
      mode,
      primaryColor: safeColor(raw.theme?.primaryColor, fallback.theme.primaryColor),
      secondaryColor: safeColor(raw.theme?.secondaryColor, fallback.theme.secondaryColor),
      accentColor: safeColor(raw.theme?.accentColor, fallback.theme.accentColor),
      backgroundColor: safeColor(raw.theme?.backgroundColor, modeDefaults.backgroundColor),
      surfaceColor: safeColor(raw.theme?.surfaceColor, modeDefaults.surfaceColor),
      textColor: safeColor(raw.theme?.textColor, modeDefaults.textColor),
      borderColor: safeColor(raw.theme?.borderColor, modeDefaults.borderColor),
      borderRadius,
      fontSize,
      fontFamily,
      spacing,
      buttonVariant,
      shadowStyle:
        raw.theme?.shadowStyle === "none" || raw.theme?.shadowStyle === "elevated"
          ? raw.theme.shadowStyle
          : "subtle",
      cardVariant:
        raw.theme?.cardVariant === "elevated" || raw.theme?.cardVariant === "flat"
          ? raw.theme.cardVariant
          : "bordered",
      navigationStyle,
    },
    screens,
    updatedAt: new Date().toISOString(),
  };
}

export type GeneratorInput = {
  projectName?: string;
  prompt: string;
  platform?: TargetPlatform;
  targetAudience?: string;
  themeMode?: ThemeMode;
  primaryColor?: string;
  secondaryColor?: string;
};

/**
 * Dynamically injects screens & features explicitly mentioned in the user's natural-language prompt
 * so even rule-based generation adapts directly to what the user typed (e.g. login, signup, billing, chat).
 */
export function enrichSpecFromPrompt(spec: UiProjectSpec, prompt: string): UiProjectSpec {
  if (spec.analysis.category === "Settings & Account Preferences") {
    return spec;
  }
  const lower = prompt.toLowerCase();
  const next: UiProjectSpec = JSON.parse(JSON.stringify(spec)) as UiProjectSpec;
  const hasScreen = (pattern: RegExp) =>
    next.screens.some((s) => pattern.test(s.id.toLowerCase()) || pattern.test(s.name.toLowerCase()));

  const homeId = next.screens[0]?.id ?? "home";
  const features = new Set(next.analysis.extractedFeatures);
  const prepended: UiScreen[] = [];
  const appended: UiScreen[] = [];

  if (/\blogin\b|sign\s*in|\bauth\b/.test(lower) && !hasScreen(/login|auth/)) {
    features.add("User Login");
    prepended.push({
      id: "login",
      name: "Login",
      route: "/login",
      description: `Sign in screen for ${next.projectName}.`,
      blocks: [
        {
          id: "dyn-login",
          type: "AuthLayout",
          title: `Sign in to ${next.projectName}`,
          subtitle: "Enter your credentials to access your account (Demo).",
          items: ["Email Address", "Password"],
          ctaLabel: "Sign In",
          targetScreenId: homeId,
          interaction: { action: "navigate", targetScreenId: homeId },
        },
      ],
    });
  }

  if (/signup|sign\s*up|register|create\s*account/.test(lower) && !hasScreen(/signup|register/)) {
    features.add("User Registration");
    prepended.push({
      id: "signup",
      name: "Sign Up",
      route: "/signup",
      description: `New user registration for ${next.projectName}.`,
      blocks: [
        {
          id: "dyn-signup",
          type: "AuthLayout",
          title: `Create ${next.projectName} Account`,
          subtitle: "Quick onboarding to get started (Demo).",
          items: ["Full Name", "Email Address", "Create Password"],
          ctaLabel: "Create Account",
          targetScreenId: homeId,
          interaction: { action: "navigate", targetScreenId: homeId },
        },
      ],
    });
  }

  if (/notification|alert/.test(lower) && !hasScreen(/notif/)) {
    features.add("Notifications");
    appended.push({
      id: "notifications",
      name: "Notifications",
      route: "/notifications",
      description: "Activity alerts and updates.",
      blocks: [
        { id: "dyn-notif-tabs", type: "Tabs", title: "Filter Alerts", items: ["All", "Unread", "Updates"] },
        {
          id: "dyn-notif-card",
          type: "Card",
          title: "Recent Activity (Demo)",
          items: ["Appointment / Status update confirmed", "New message in your inbox"],
          ctaLabel: "Mark All Read",
          interaction: { action: "show-toast", toastMessage: "All notifications marked as read (Demo)" },
        },
      ],
    });
  }

  if (/chat|messag/.test(lower) && !hasScreen(/messag|chat/)) {
    features.add("Messaging");
    appended.push({
      id: "messages",
      name: "Messages",
      route: "/messages",
      description: "Direct communication and updates.",
      blocks: [
        { id: "dyn-msg-in", type: "Input", title: "Search conversations..." },
        {
          id: "dyn-msg-card",
          type: "Card",
          title: "Inbox Threads (Demo)",
          items: ["Primary Support Thread", "Updates & Follow-ups"],
          ctaLabel: "Send Reply",
          interaction: { action: "show-toast", toastMessage: "Demo message sent" },
        },
      ],
    });
  }

  if (/payment|billing|invoice|pricing|subscription/.test(lower) && !hasScreen(/billing|payment|checkout|pricing/)) {
    features.add("Payments & Billing");
    appended.push({
      id: "billing",
      name: "Billing & Payments",
      route: "/billing",
      description: "Plans, invoices, and payment methods.",
      blocks: [
        { id: "dyn-pay-price", type: "Pricing", title: "Available Plans (Demo)", items: ["Basic — Free", "Pro — $29/mo", "Team — $79/mo"], ctaLabel: "Select Plan" },
        { id: "dyn-pay-form", type: "Form", title: "Payment Details (Demo)", items: ["Cardholder Name", "Billing Email", "Card Number (Demo)"], ctaLabel: "Confirm Payment" },
      ],
    });
  }

  if (/analytics|report|chart/.test(lower) && !hasScreen(/analytics|report/)) {
    features.add("Analytics & Reports");
    appended.push({
      id: "analytics",
      name: "Analytics",
      route: "/analytics",
      description: "Key metrics and trend charts.",
      blocks: [
        { id: "dyn-an-stat", type: "StatsCard", title: "Metrics Overview (Demo)", metrics: [{ label: "Active", value: "1,420", delta: "+12%" }, { label: "Completion", value: "94%", delta: "+3%" }] },
        { id: "dyn-an-chart", type: "Chart", title: "Weekly Activity Trend (Demo)" },
      ],
    });
  }

  if (/setting/.test(lower) && !hasScreen(/setting/)) {
    features.add("Settings");
    appended.push({
      id: "settings",
      name: "Settings",
      route: "/settings",
      description: "Account and notification preferences.",
      blocks: [
        { id: "dyn-set-form", type: "Form", title: "Preferences (Demo)", items: ["Display Name", "Email Address", "Notification Frequency"], ctaLabel: "Save Preferences" },
      ],
    });
  }

  if (/profile|account/.test(lower) && !hasScreen(/profile|account/)) {
    features.add("User Profile");
    appended.push({
      id: "profile",
      name: "Profile",
      route: "/profile",
      description: "User profile details and history.",
      blocks: [
        { id: "dyn-prof", type: "ProfileCard", title: `${next.projectName} Member (Demo)`, subtitle: "Account details · Preferences · Activity" },
      ],
    });
  }

  if (prepended.length > 0 || appended.length > 0) {
    // Keep core dashboard/home first when no explicit auth-first flow, or put login/signup right after/before cleanly:
    // Put prepended (Login/Sign Up) at the start so the user immediately sees the Login/Sign Up screens they asked for!
    next.screens = [...prepended, ...next.screens, ...appended].slice(0, 12);
    // Ensure if mobile platform has >4 screens, sidebar is used so all screens stay accessible
    if (next.screens.length > 4 && next.theme.navigationStyle === "bottom-tabs") {
      next.theme.navigationStyle = "sidebar";
    }
  }

  next.analysis.extractedFeatures = [...features].slice(0, 10);
  return next;
}

/**
 * Rich category-aware rule-based UI specification builder when AI credentials are unavailable or skipped.
 */
export function buildRuleBasedUiSpec(input: GeneratorInput): UiProjectSpec {
  return enrichSpecFromPrompt(buildBaseRuleBasedUiSpec(input), input.prompt);
}

function extractPromptSubject(prompt: string): string {
  const cleaned = prompt
    .replace(/\b(create|build|design|make|want|need|app|application|website|platform|system|modern|simple|with|for|and|the|a|an)\b/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  const words = cleaned.split(" ").filter((w) => w.length > 2).slice(0, 4);
  if (words.length === 0) return "Custom App";
  return words.map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
}

function buildBaseRuleBasedUiSpec(input: GeneratorInput): UiProjectSpec {
  const lower = input.prompt.toLowerCase();
  const mode: ThemeMode = /light\s*mode|light\s*theme|white\s*theme|bright/.test(lower)
    ? "light"
    : /dark\s*mode|dark\s*theme|black\s*theme/.test(lower)
      ? "dark"
      : input.themeMode === "light"
        ? "light"
        : "dark";
  const modeDefaults = getThemeDefaults(mode);
  const platform: TargetPlatform = input.platform ?? "Responsive";
  const isMobile = platform === "Android" || platform === "iOS";

  const isSettingsFocused =
    /\bsettings?\b/.test(lower) &&
    /profile|password|notification|account|logout|appearance|toggle/.test(lower);
  const isProjectMgmt = !isSettingsFocused && /project management|kanban|sprint|agency|task|milestone|team assignment/.test(lower);
  const isCrm = !isSettingsFocused && /crm|pipeline|deal|lead|sales|client management|customer relationship/.test(lower);
  const isFinance = !isSettingsFocused && /finance|fintech|bank|wallet|budget|expense|invoice|accounting|crypto/.test(lower);
  const isHealthcare = !isSettingsFocused && /health|clinic|patient|doctor|medical|hospital|appointment|telemedicine/.test(lower);
  const isFood = !isSettingsFocused && /food|restaurant|delivery|menu|order|meal|grocery/.test(lower);
  const isEducation = !isSettingsFocused && /education|school|course|lms|learning|student|teacher|quiz|academy/.test(lower);
  const isRealEstate = !isSettingsFocused && /real estate|property|apartment|house|rent|mortgage|listing/.test(lower);
  const isFitness = !isSettingsFocused && /fitness|gym|workout|exercise|diet|calories|trainer|yoga/.test(lower);
  const isBooking = !isSettingsFocused && /booking|hotel|travel|flight|salon|reservation|event|ticket/.test(lower);
  const isSaas = !isSettingsFocused && /saas|dashboard|analytics|admin|workspace|metrics|reporting/.test(lower);
  const isSocial = !isSettingsFocused && /social|feed|chat|messag|community|post|follow/.test(lower);
  const isEcommerce = !isSettingsFocused && /ecommerce|e-commerce|shop|store|product|cart|checkout/.test(lower);

  const promptColor = /purple|violet/.test(lower)
    ? "#8B5CF6"
    : /green|emerald/.test(lower)
      ? "#10B981"
      : /orange|amber/.test(lower)
        ? "#F97316"
        : /red|rose|pink/.test(lower)
          ? "#EC4899"
          : /cyan|teal|sky/.test(lower)
            ? "#0EA5E9"
            : undefined;

  const primaryColor = safeColor(
    input.primaryColor ?? promptColor,
    isFood || isFitness
      ? "#F97316"
      : isFinance
        ? "#10B981"
        : isHealthcare || isRealEstate
          ? "#0EA5E9"
          : isEducation
            ? "#8B5CF6"
            : "#555BFF",
  );
  const secondaryColor = safeColor(
    input.secondaryColor,
    isFood ? "#10B981" : isCrm ? "#EC4899" : "#06B6D4",
  );
  const accentColor = "#A477FF";

  const baseTheme = (navStyle: NavigationStyle): UiThemeConfig => ({
    mode,
    primaryColor,
    secondaryColor,
    accentColor,
    ...modeDefaults,
    borderRadius: /pill|round/.test(lower) ? "pill" : /sharp|square/.test(lower) ? "sharp" : "rounded",
    fontSize: "standard",
    fontFamily: /mono|developer/.test(lower) ? "mono" : /serif|editorial/.test(lower) ? "serif" : "sans",
    spacing: /minimal|clean|spacious/.test(lower) ? "spacious" : "comfortable",
    buttonVariant: "solid",
    navigationStyle: /sidebar/.test(lower)
      ? "sidebar"
      : /topbar|navbar/.test(lower)
        ? "topbar"
        : isMobile
          ? "bottom-tabs"
          : navStyle,
  });

  if (isSettingsFocused) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "Dashboard Settings", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Dashboard users & account owners", 120),
      analysis: {
        category: "Settings & Account Preferences",
        roles: ["Account Owner", "Team Member"],
        extractedFeatures: [
          "Profile Information",
          "Account Settings",
          "Change Password",
          "Light/Dark Mode Toggle",
          "Notification Preferences",
          "Logout Confirmation",
        ],
        suggestedMissingFeatures: ["Two-Factor Authentication (2FA)", "Active Sessions List"],
        followUpQuestions: ["Should password changes require current password verification?"],
        designSystemNote: "Minimal, uncluttered cards with clear section grouping and accessible form controls.",
      },
      theme: baseTheme("sidebar"),
      screens: [
        {
          id: "profile",
          name: "Profile & Account",
          route: "/settings/profile",
          description: "Manage your personal profile information and account identity.",
          blocks: [
            {
              id: "st1",
              type: "ProfileCard",
              title: "Alex Morgan (Demo)",
              subtitle: "alex.morgan@company.com · Product Lead",
              items: ["Verified Account", "Timezone: IST (UTC+5:30)"],
            },
            {
              id: "st2",
              type: "Form",
              title: "Profile Information (Demo)",
              subtitle: "Update your name, display email, and workspace role.",
              items: ["Full Name", "Email Address", "Job Title / Role"],
              ctaLabel: "Save Profile",
              interaction: { action: "show-toast", toastMessage: "Profile settings saved (Demo)" },
            },
          ],
        },
        {
          id: "security",
          name: "Password & Logout",
          route: "/settings/security",
          description: "Update your password and manage your active session.",
          blocks: [
            {
              id: "st3",
              type: "Form",
              title: "Change Password (Demo)",
              subtitle: "Use at least 8 characters with a mix of letters and numbers.",
              items: ["Current Password", "New Password", "Confirm New Password"],
              ctaLabel: "Update Password",
              interaction: { action: "show-toast", toastMessage: "Password updated in demo session" },
            },
            {
              id: "st4",
              type: "Modal",
              title: "Sign Out of Dashboard",
              subtitle: "End your current session on this device safely.",
              ctaLabel: "Log Out",
              interaction: {
                action: "open-modal",
                modalTitle: "Confirm Logout (Demo)",
                modalBody: "Are you sure you want to log out of your demo dashboard session?",
              },
            },
          ],
        },
        {
          id: "appearance",
          name: "Appearance",
          route: "/settings/appearance",
          description: "Switch between Light and Dark themes and customize display density.",
          blocks: [
            {
              id: "st5",
              type: "Tabs",
              title: "Theme Mode (Demo)",
              items: ["Dark Mode", "Light Mode", "System Default"],
            },
            {
              id: "st6",
              type: "Card",
              title: "Interface Preferences",
              subtitle: "Adjust sidebar behavior and compact table density.",
              items: ["High-Contrast Text", "Compact Sidebar", "Smooth Transitions"],
              ctaLabel: "Apply Theme",
              interaction: { action: "show-toast", toastMessage: "Theme preference updated (Demo)" },
            },
          ],
        },
        {
          id: "notifications",
          name: "Notifications",
          route: "/settings/notifications",
          description: "Choose which email, push, and activity alerts you receive.",
          blocks: [
            {
              id: "st7",
              type: "Tabs",
              title: "Notification Channels",
              items: ["All Alerts", "Email Only", "Push Only"],
            },
            {
              id: "st8",
              type: "Card",
              title: "Notification Preferences (Demo)",
              subtitle: "Control security alerts, project updates, and weekly summaries.",
              items: ["Security & Login Alerts (On)", "Project Mentions (On)", "Weekly Digest Email (Off)"],
              ctaLabel: "Save Preferences",
              interaction: { action: "show-toast", toastMessage: "Notification preferences saved (Demo)" },
            },
          ],
        },
      ],
    };
  }

  if (isProjectMgmt) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "AgencyFlow PM", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Software agencies, PMs & engineering teams", 120),
      analysis: {
        category: "Project Management & Agency Operations",
        roles: ["Agency Admin", "Project Manager", "Engineer / Designer", "Client Viewer"],
        extractedFeatures: ["Project Tracking", "Team Assignments", "Analytics & Velocity", "Client Management", "Task Boards"],
        suggestedMissingFeatures: ["Time Tracking & Billable Hours", "Milestone Approval Portal", "Slack / GitHub Webhooks"],
        followUpQuestions: [
          "Should clients receive a read-only portal link to approve milestones?",
          "Do you need sprint velocity charts or billable utilization tracking?",
        ],
        designSystemNote: "Sidebar workspace with KPI summary strip, filterable tables, and sprint charts.",
      },
      theme: baseTheme("sidebar"),
      screens: [
        {
          id: "dashboard",
          name: "Dashboard",
          route: "/dashboard",
          description: "Executive overview of active agency projects, sprint health, and deadlines.",
          blocks: [
            {
              id: "pm1",
              type: "StatsCard",
              title: "Agency Operations Pulse (Demo Data)",
              metrics: [
                { label: "Active Projects", value: "14", delta: "+3 this month" },
                { label: "On-Time Delivery", value: "94%", delta: "+2.1%" },
                { label: "Billable Utilization", value: "82%", delta: "Optimal" },
                { label: "Open Blockers", value: "3", delta: "-4 vs last wk" },
              ],
            },
            { id: "pm2", type: "Chart", title: "Weekly Sprint Velocity & Hours Logged (Demo)", subtitle: "Planned vs completed story points across active squads", span: "half" },
            {
              id: "pm3",
              type: "Card",
              title: "Upcoming Client Milestones",
              subtitle: "Next 7 days across design & engineering",
              items: ["FinPay Mobile v2 — QA Signoff", "CloudOps Portal — Staging Demo", "NovaHealth — API Audit"],
              ctaLabel: "Open Projects",
              targetScreenId: "projects",
              span: "half",
            },
          ],
        },
        {
          id: "projects",
          name: "Projects",
          route: "/projects",
          description: "All client engagements with status, budget, and lead assignment.",
          blocks: [
            { id: "pm4", type: "Input", title: "Search projects by client, lead, or tag...", span: "half" },
            { id: "pm5", type: "Dropdown", title: "Status Filter", items: ["All Active", "In Review", "At Risk", "Completed"], span: "half" },
            {
              id: "pm6",
              type: "Table",
              title: "Active Client Projects (Demo Data)",
              columns: ["Project", "Client", "Lead", "Status", "Progress"],
              rows: [
                ["FinPay Mobile v2", "FinPay Ltd", "Aarav K.", "On Track", "78%"],
                ["CloudOps Portal", "CloudOps Inc", "Meera S.", "In Review", "92%"],
                ["NovaHealth CRM", "NovaHealth", "Rohan V.", "At Risk", "45%"],
                ["RetailPulse POS", "RetailPulse", "Priya N.", "On Track", "64%"],
              ],
              ctaLabel: "Inspect Project",
              targetScreenId: "project-details",
            },
          ],
        },
        {
          id: "project-details",
          name: "Project Details",
          route: "/projects/finpay-v2",
          description: "Deep dive into deliverables, squad members, and client signoff.",
          blocks: [
            { id: "pm7", type: "Hero", title: "FinPay Mobile v2", subtitle: "iOS & Android Banking Redesign · Target Launch: May 24", ctaLabel: "View Tasks", targetScreenId: "tasks" },
            { id: "pm8", type: "Tabs", title: "Project Workspace Views", items: ["Overview", "Milestones", "Files & Specs", "Client Feedback"] },
            { id: "pm9", type: "Card", title: "Assigned Squad", items: ["Aarav K. (Tech Lead)", "Diya M. (Product Designer)", "Kabir R. (QA Engineer)"] },
          ],
        },
        {
          id: "tasks",
          name: "Tasks",
          route: "/tasks",
          description: "Kanban & priority task queue across sprints.",
          blocks: [
            { id: "pm10", type: "Tabs", title: "Board Filter", items: ["All Tasks", "To Do (6)", "In Progress (4)", "Review (3)"] },
            {
              id: "pm11",
              type: "Table",
              title: "Sprint 14 Deliverables (Demo Data)",
              columns: ["Task", "Assignee", "Priority", "Stage"],
              rows: [
                ["Biometric auth flow", "Aarav K.", "High", "In Progress"],
                ["Checkout accessibility pass", "Diya M.", "Medium", "Review"],
                ["Webhook retry queue", "Rohan V.", "High", "To Do"],
              ],
            },
          ],
        },
        {
          id: "team",
          name: "Team Members",
          route: "/team",
          description: "Workload capacity and role directory.",
          blocks: [
            { id: "pm12", type: "ProfileCard", title: "Engineering & Design Roster", subtitle: "12 active specialists · 82% average capacity", items: ["Frontend (4)", "Mobile (3)", "Backend (3)", "Design (2)"] },
          ],
        },
        {
          id: "analytics",
          name: "Analytics",
          route: "/analytics",
          description: "Margin, velocity, and client retention trends.",
          blocks: [
            { id: "pm13", type: "Chart", title: "Monthly Billable Revenue vs Capacity (Demo)", subtitle: "Last 6 billing cycles" },
            { id: "pm14", type: "StatsCard", title: "Delivery KPIs", metrics: [{ label: "Avg Cycle Time", value: "3.2d", delta: "-18%" }, { label: "Client NPS", value: "74", delta: "+6" }] },
          ],
        },
        {
          id: "settings",
          name: "Settings",
          route: "/settings",
          description: "Agency workspace, billing, and notification rules.",
          blocks: [
            { id: "pm15", type: "Form", title: "Workspace Configuration", items: ["Agency Name", "Default Hourly Rate", "Slack Webhook URL"], ctaLabel: "Save Preferences" },
          ],
        },
      ],
    };
  }

  if (isCrm) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "PipelinePro CRM", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Sales teams, account executives & founders", 120),
      analysis: {
        category: "CRM & Revenue Operations",
        roles: ["Sales Rep", "Account Executive", "Revenue Manager"],
        extractedFeatures: ["Lead & Deal Pipeline", "Contact Directory", "Activity Timeline", "Revenue Forecasting"],
        suggestedMissingFeatures: ["Email Sequence Sync", "Automated Follow-up Reminders", "Quote / Proposal Export"],
        followUpQuestions: [
          "Do you need multi-currency deal values or regional sales territories?",
          "Should contacts sync with Gmail or Outlook calendars?",
        ],
        designSystemNote: "Clean data tables, pipeline stage tabs, and high-contrast deal metrics.",
      },
      theme: baseTheme("sidebar"),
      screens: [
        {
          id: "overview",
          name: "Sales Overview",
          route: "/overview",
          description: "Quota attainment, open pipeline, and closing velocity.",
          blocks: [
            {
              id: "cr1",
              type: "StatsCard",
              title: "Q2 Pipeline Summary (Demo Data)",
              metrics: [
                { label: "Open Pipeline", value: "$482k", delta: "+14%" },
                { label: "Closed Won", value: "$164k", delta: "+22%" },
                { label: "Win Rate", value: "31.4%", delta: "+3.2%" },
                { label: "Avg Deal Size", value: "$18.5k", delta: "Steady" },
              ],
            },
            { id: "cr2", type: "Chart", title: "Monthly Closed Revenue Forecast (Demo)", subtitle: "Weighted by stage probability" },
          ],
        },
        {
          id: "pipeline",
          name: "Deals Pipeline",
          route: "/pipeline",
          description: "Track deals across qualification, proposal, and negotiation.",
          blocks: [
            { id: "cr3", type: "Tabs", title: "Pipeline Stages", items: ["All Deals", "Qualified (8)", "Proposal (5)", "Negotiation (3)"] },
            {
              id: "cr4",
              type: "Table",
              title: "Priority Opportunities (Demo Data)",
              columns: ["Account", "Owner", "Value", "Stage", "Close Date"],
              rows: [
                ["Apex Logistics", "Sarah T.", "$42,000", "Negotiation", "Apr 28"],
                ["Veloce Retail", "Dev P.", "$24,500", "Proposal", "May 06"],
                ["Kinetix AI", "Sarah T.", "$65,000", "Qualified", "May 19"],
              ],
            },
          ],
        },
        {
          id: "contacts",
          name: "Contacts",
          route: "/contacts",
          description: "Customer and stakeholder directory with quick filters.",
          blocks: [
            { id: "cr5", type: "Input", title: "Search contacts by name, company, or email..." },
            { id: "cr6", type: "ProfileCard", title: "Key Stakeholders", subtitle: "Recent interactions and account health", items: ["Maya Lin · VP Product", "Carlos Mendez · CTO", "Elena Rostova · Ops Lead"] },
          ],
        },
        {
          id: "settings",
          name: "CRM Settings",
          route: "/settings",
          description: "Pipeline stages, custom fields, and team permissions.",
          blocks: [
            { id: "cr7", type: "Form", title: "Pipeline Rules", items: ["Default Currency", "Auto-Assign Lead Owner", "Stale Deal Alert (Days)"], ctaLabel: "Update CRM" },
          ],
        },
      ],
    };
  }

  if (isFinance) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "LedgerFlow Finance", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Finance teams & modern consumers", 120),
      analysis: {
        category: "FinTech & Treasury Dashboard",
        roles: ["Account Owner", "Finance Controller", "Auditor"],
        extractedFeatures: ["Account Balances", "Transaction Ledger", "Budget Limits", "Cashflow Analytics"],
        suggestedMissingFeatures: ["2FA Transfer Approval", "CSV / Tax Export", "Recurring Bill Alerts"],
        followUpQuestions: [
          "Is this for personal wealth tracking or B2B multi-entity treasury?",
          "Do you need multi-currency conversion and virtual cards?",
        ],
        designSystemNote: "Tabular numerals, high-clarity green/amber deltas, and scannable ledgers.",
      },
      theme: baseTheme("sidebar"),
      screens: [
        {
          id: "overview",
          name: "Overview",
          route: "/overview",
          description: "Net cash position, burn rate, and recent transfers.",
          blocks: [
            {
              id: "fn1",
              type: "StatsCard",
              title: "Treasury Snapshot (Demo Data)",
              metrics: [
                { label: "Total Balance", value: "$148,920", delta: "+6.4%" },
                { label: "Monthly Inflow", value: "$42,100", delta: "+11%" },
                { label: "Monthly Spend", value: "$19,450", delta: "-4.2%" },
              ],
            },
            { id: "fn2", type: "Chart", title: "6-Month Cashflow Trend (Demo)", subtitle: "Net positive margin every month" },
          ],
        },
        {
          id: "transactions",
          name: "Transactions",
          route: "/transactions",
          description: "Categorized ledger with search and status badges.",
          blocks: [
            { id: "fn3", type: "Input", title: "Filter by merchant, category, or reference..." },
            {
              id: "fn4",
              type: "Table",
              title: "Recent Ledger Entries (Demo Data)",
              columns: ["Date", "Merchant", "Category", "Amount", "Status"],
              rows: [
                ["Apr 14", "Cloudflare Workers", "Infrastructure", "-$240.00", "Settled"],
                ["Apr 13", "Stripe Payout", "Revenue", "+$8,420.00", "Settled"],
                ["Apr 11", "Figma Org", "Design Tools", "-$180.00", "Pending"],
              ],
            },
          ],
        },
        {
          id: "budgets",
          name: "Budgets",
          route: "/budgets",
          description: "Departmental limits and spend alerts.",
          blocks: [
            { id: "fn5", type: "Card", title: "Department Allocations (Demo)", items: ["Cloud & Infra: 62% used", "Marketing: 48% used", "Software: 81% used"], ctaLabel: "Adjust Limit" },
          ],
        },
        {
          id: "settings",
          name: "Security & Settings",
          route: "/settings",
          description: "Approval thresholds and statement exports.",
          blocks: [
            { id: "fn6", type: "Form", title: "Approval Controls", items: ["Dual-Approval Threshold ($)", "Notification Email", "Fiscal Year Start"], ctaLabel: "Save Controls" },
          ],
        },
      ],
    };
  }

  if (isHealthcare) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "CarePulse Clinic", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Patients, clinicians & clinic coordinators", 120),
      analysis: {
        category: "Healthcare & Patient Portal",
        roles: ["Patient", "Clinician", "Front-Desk Coordinator"],
        extractedFeatures: ["Appointment Scheduling", "Patient Directory", "Clinical Notes", "Secure Messaging"],
        suggestedMissingFeatures: ["Consent & Privacy Audit Log", "Telehealth Video Room", "Lab Result Alerts"],
        followUpQuestions: [
          "Does the portal require telehealth video consultations or in-person booking only?",
          "Which compliance standards apply in your region (HIPAA, DISHA, GDPR)?",
        ],
        designSystemNote: "Calm accessible contrast, clear appointment statuses, and low-clutter forms.",
      },
      theme: baseTheme("sidebar"),
      screens: [
        {
          id: "dashboard",
          name: "Clinic Overview",
          route: "/dashboard",
          description: "Today's schedule, triage queue, and clinic metrics.",
          blocks: [
            {
              id: "hc1",
              type: "StatsCard",
              title: "Today's Schedule (Demo Data)",
              metrics: [
                { label: "Appointments", value: "28", delta: "4 remaining" },
                { label: "Telehealth", value: "9", delta: "On schedule" },
                { label: "Avg Wait Time", value: "6m", delta: "-2m" },
              ],
            },
            {
              id: "hc2",
              type: "Table",
              title: "Upcoming Visits (Demo Data)",
              columns: ["Time", "Patient", "Visit Type", "Clinician", "Status"],
              rows: [
                ["10:30 AM", "Ananya R.", "Follow-up", "Dr. Nair", "Checked In"],
                ["11:00 AM", "Vikram S.", "Telehealth", "Dr. Kapoor", "Scheduled"],
                ["11:45 AM", "Priya D.", "Lab Review", "Dr. Nair", "Confirmed"],
              ],
            },
          ],
        },
        {
          id: "booking",
          name: "Book Appointment",
          route: "/book",
          description: "Patient self-service scheduling flow.",
          blocks: [
            { id: "hc3", type: "Form", title: "Request Consultation (Demo)", items: ["Patient Full Name", "Department / Specialist", "Preferred Date & Time", "Reason for Visit"], ctaLabel: "Confirm Slot" },
          ],
        },
        {
          id: "patients",
          name: "Patient Records",
          route: "/patients",
          description: "Searchable patient summaries and care plans.",
          blocks: [
            { id: "hc4", type: "Input", title: "Search patient ID or name..." },
            { id: "hc5", type: "ProfileCard", title: "Patient Care Summary", subtitle: "Vitals · Prescriptions · Allergy Alerts", items: ["Last Visit: 12 Mar", "Blood Group: O+", "Active Plan: Wellness"] },
          ],
        },
      ],
    };
  }

  if (isFood) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "QuickBite Delivery", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Hungry local customers & restaurant partners", 120),
      analysis: {
        category: "Food Delivery & Logistics",
        roles: ["Customer", "Restaurant Partner", "Delivery Rider"],
        extractedFeatures: ["Authentication", "Restaurant Discovery", "Food Categories", "Cart & Checkout", "Live Order Tracking"],
        suggestedMissingFeatures: ["Promo Codes & Loyalty Wallet", "Saved Delivery Addresses", "In-App Rider Chat"],
        followUpQuestions: [
          "Will you support multi-restaurant orders in a single cart?",
          "Which payment gateways do you prefer (Stripe, Razorpay, Cash on Delivery)?",
        ],
        designSystemNote: "Warm appetizing accent color with clear dish cards and live status timeline.",
      },
      theme: baseTheme("bottom-tabs"),
      screens: [
        {
          id: "home",
          name: "Home",
          route: "/home",
          description: "Personalized restaurant discovery, search, and categories.",
          blocks: [
            { id: "b1", type: "Input", title: "Search dishes, cuisines, or restaurants..." },
            { id: "b2", type: "Hero", title: "30-Min Express Delivery (Demo)", subtitle: "Fresh meals from top-rated kitchens near you.", ctaLabel: "Browse Restaurants", targetScreenId: "restaurants" },
            { id: "b3", type: "Tabs", title: "Popular Categories", items: ["All", "Pizza", "Healthy Bowls", "Biryani", "Desserts"] },
            { id: "b4", type: "ProductCard", title: "Trending Near You (Demo)", items: ["Artisan Pizza · $14 · 25m", "Avocado Bowl · $11 · 20m", "Spice Kitchen · $16 · 30m"], ctaLabel: "View Menu", targetScreenId: "food-details" },
          ],
        },
        {
          id: "restaurants",
          name: "Restaurants",
          route: "/restaurants",
          description: "Filterable directory with ratings and ETA.",
          blocks: [
            { id: "b5", type: "Dropdown", title: "Sort By", items: ["Fastest Delivery", "Top Rated (4.5+)", "Under 30 mins"] },
            { id: "b6", type: "ProductCard", title: "Open Kitchens (Demo)", items: ["Bella Napoli · 4.8★", "Green Bowl Co. · 4.7★", "Tandoor Express · 4.9★"], ctaLabel: "Open Dish", targetScreenId: "food-details" },
          ],
        },
        {
          id: "food-details",
          name: "Dish Details",
          route: "/dish/margherita",
          description: "Portion sizes, add-ons, and add-to-cart action.",
          blocks: [
            { id: "b7", type: "Card", title: "Wood-Fired Margherita (Demo)", subtitle: "San Marzano tomato, fresh basil, buffalo mozzarella · $14.00", items: ["Regular 10\"", "Large 14\"", "Extra Mozzarella (+$2)"], ctaLabel: "Add to Cart", targetScreenId: "cart" },
          ],
        },
        {
          id: "cart",
          name: "Cart & Checkout",
          route: "/checkout",
          description: "Order summary, delivery address, and payment selection.",
          blocks: [
            { id: "b8", type: "Table", title: "Your Order (Demo)", columns: ["Item", "Qty", "Price"], rows: [["Wood-Fired Margherita", "1", "$14.00"], ["Delivery Fee", "—", "$1.99"], ["Total", "—", "$15.99"]] },
            { id: "b9", type: "Form", title: "Delivery & Payment (Demo)", items: ["Street Address", "Delivery Instructions", "Payment Method (Card / UPI)"], ctaLabel: "Place Demo Order", targetScreenId: "tracking" },
          ],
        },
        {
          id: "tracking",
          name: "Order Tracking",
          route: "/orders/live",
          description: "Real-time order progress from kitchen to doorstep.",
          blocks: [
            { id: "b10", type: "StatsCard", title: "Order #QB-4821 Status (Demo)", metrics: [{ label: "Stage", value: "On the Way", delta: "ETA 12m" }, { label: "Courier", value: "Alex M.", delta: "4.9★" }] },
            { id: "b11", type: "Modal", title: "Contact Courier", subtitle: "Send quick delivery instructions to your rider.", ctaLabel: "Message Rider" },
          ],
        },
        {
          id: "login",
          name: "Login / Auth",
          route: "/login",
          description: "Quick phone/email authentication screen.",
          blocks: [
            { id: "b12", type: "AuthLayout", title: "Sign in to QuickBite (Demo)", subtitle: "Save addresses and track live deliveries.", items: ["Email or Phone", "One-Time Code / Password"], ctaLabel: "Continue" },
          ],
        },
        {
          id: "profile",
          name: "Profile",
          route: "/profile",
          description: "Saved addresses, payment methods, and past orders.",
          blocks: [
            { id: "b13", type: "ProfileCard", title: "Customer Account (Demo)", subtitle: "12 Past Orders · 2 Saved Addresses", items: ["Payment Methods", "Order History", "Help Center"] },
          ],
        },
      ],
    };
  }

  if (isSaas) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "MetricPulse SaaS", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "B2B teams & product operators", 120),
      analysis: {
        category: "SaaS Analytics & Operations Dashboard",
        roles: ["Workspace Owner", "Team Member", "Viewer"],
        extractedFeatures: ["KPI Overview", "Analytics Charts", "User Management", "Reports", "Workspace Settings"],
        suggestedMissingFeatures: ["Role-Based Access Control (RBAC)", "Audit Activity Log", "CSV / PDF Export"],
        followUpQuestions: [
          "Do you need multi-tenant organization switching?",
          "Should team members have granular read/write permissions?",
        ],
        designSystemNote: "Persistent sidebar, KPI stats row, chart visualizations, and tabular data.",
      },
      theme: baseTheme("sidebar"),
      screens: [
        {
          id: "dashboard",
          name: "Dashboard",
          route: "/dashboard",
          description: "High-level KPIs and live trend visualizations.",
          blocks: [
            {
              id: "s1",
              type: "StatsCard",
              title: "Key Performance Metrics (Demo Data)",
              metrics: [
                { label: "MRR", value: "$48.2k", delta: "+12.4%" },
                { label: "Active Users", value: "3,418", delta: "+8.1%" },
                { label: "Net Retention", value: "108%", delta: "+2%" },
                { label: "Churn", value: "1.4%", delta: "-0.3%" },
              ],
            },
            { id: "s2", type: "Chart", title: "Weekly Revenue & Active Sessions (Demo)", subtitle: "30-day rolling comparison" },
          ],
        },
        {
          id: "analytics",
          name: "Analytics",
          route: "/analytics",
          description: "Funnels, cohort retention, and custom breakdown.",
          blocks: [
            { id: "s3", type: "Tabs", title: "Report Dimension", items: ["Acquisition", "Activation", "Retention", "Revenue"] },
            { id: "s4", type: "Chart", title: "Cohort Conversion Funnel (Demo)", subtitle: "Signup to paid conversion across channels" },
          ],
        },
        {
          id: "users",
          name: "Users",
          route: "/users",
          description: "Team directory, role badges, and invite modal.",
          blocks: [
            { id: "s5", type: "Input", title: "Search team members by name or role..." },
            {
              id: "s6",
              type: "Table",
              title: "Workspace Members (Demo Data)",
              columns: ["Name", "Role", "Status", "Last Active"],
              rows: [
                ["Elena Vance", "Owner", "Active", "2m ago"],
                ["Marcus Chen", "Admin", "Active", "1h ago"],
                ["Nadia Patel", "Analyst", "Invited", "Pending"],
              ],
              ctaLabel: "Invite Member",
            },
          ],
        },
        {
          id: "settings",
          name: "Settings",
          route: "/settings",
          description: "Workspace preferences, billing, and webhooks.",
          blocks: [
            { id: "s7", type: "Form", title: "Workspace Settings (Demo)", items: ["Organization Name", "Billing Email", "Webhook Endpoint"], ctaLabel: "Save Changes" },
          ],
        },
      ],
    };
  }

  if (isSocial) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "CreatorCircle Social", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Creators & community members", 120),
      analysis: {
        category: "Social & Messaging Platform",
        roles: ["Member", "Creator", "Moderator"],
        extractedFeatures: ["Activity Feed", "User Profiles", "Direct Messaging", "Notifications", "Search"],
        suggestedMissingFeatures: ["Content Reporting & Moderation", "Block/Mute Controls", "Media Compression"],
        followUpQuestions: [
          "Will users share short video/audio or primarily text and images?",
          "Do you need real-time 1:1 and group messaging?",
        ],
        designSystemNote: "Card-based feed with instant search, tabs, and clean profile headers.",
      },
      theme: baseTheme("topbar"),
      screens: [
        {
          id: "feed",
          name: "Home Feed",
          route: "/feed",
          description: "Chronological and trending community posts.",
          blocks: [
            { id: "so1", type: "Input", title: "Share an update with your network..." },
            { id: "so2", type: "Tabs", title: "Feed Filter", items: ["For You", "Following", "Design", "Engineering"] },
            { id: "so3", type: "Card", title: "Community Showcase (Demo)", subtitle: "Posted 12m ago · 24 replies", items: ["Design System v2", "Mobile Launch Notes"], ctaLabel: "Open Thread", targetScreenId: "messages" },
          ],
        },
        {
          id: "search",
          name: "Explore & Search",
          route: "/search",
          description: "Discover people, topics, and communities.",
          blocks: [
            { id: "so4", type: "Input", title: "Search creators, tags, or topics..." },
            { id: "so5", type: "Badge", title: "Trending Topics", items: ["#UIDesign", "#NextJS", "#MobileApps", "#AI"] },
          ],
        },
        {
          id: "messages",
          name: "Messages",
          route: "/messages",
          description: "Real-time direct and group conversations.",
          blocks: [
            { id: "so6", type: "Card", title: "Active Chats (Demo)", items: ["Product Design Channel · 3 new", "Engineering Sync · Online"], ctaLabel: "Send Message" },
          ],
        },
        {
          id: "profile",
          name: "Profile",
          route: "/profile",
          description: "Creator bio, posts, and follower stats.",
          blocks: [
            { id: "so7", type: "ProfileCard", title: "Creator Profile (Demo)", subtitle: "Product Designer · 4.2k followers", items: ["Posts (48)", "Following (190)", "Saved (24)"] },
          ],
        },
      ],
    };
  }

  if (isEducation) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "LearnFlow Academy", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Students, instructors & academic admins", 120),
      analysis: {
        category: "Education & LMS Platform",
        roles: ["Student", "Instructor", "Administrator"],
        extractedFeatures: ["Course Catalog", "Lesson Player", "Quizzes & Progress", "Certificates"],
        suggestedMissingFeatures: ["Discussion Forum", "Offline Lesson Downloads", "Cohort Leaderboard"],
        followUpQuestions: ["Will courses be self-paced video or live cohort sessions?"],
        designSystemNote: "Clear progress metrics, structured course cards, and distraction-free lessons.",
      },
      theme: baseTheme("sidebar"),
      screens: [
        {
          id: "dashboard",
          name: "Learning Dashboard",
          route: "/dashboard",
          description: "Active courses, study streak, and upcoming deadlines.",
          blocks: [
            { id: "ed1", type: "StatsCard", title: "Study Progress (Demo)", metrics: [{ label: "Courses Active", value: "4", delta: "In progress" }, { label: "Completion", value: "76%", delta: "+8% wk" }, { label: "Streak", value: "12d", delta: "Best: 18d" }] },
            { id: "ed2", type: "ProductCard", title: "Continue Learning (Demo)", items: ["Full-Stack Next.js · 80%", "UI Systems · 62%", "Cloudflare Edge · 45%"], ctaLabel: "Open Course", targetScreenId: "courses" },
          ],
        },
        {
          id: "courses",
          name: "Course Catalog",
          route: "/courses",
          description: "Browse lessons by topic and skill level.",
          blocks: [
            { id: "ed3", type: "Input", title: "Search courses or instructors..." },
            { id: "ed4", type: "Tabs", title: "Track", items: ["All", "Development", "Design", "AI & Data"] },
            { id: "ed5", type: "Table", title: "Syllabus Modules (Demo)", columns: ["Module", "Duration", "Status"], rows: [["1. Architecture", "24m", "Completed"], ["2. Components", "38m", "In Progress"], ["3. Deployment", "30m", "Locked"]] },
          ],
        },
      ],
    };
  }

  if (isRealEstate) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "PropVista Estates", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Home buyers, renters & property agents", 120),
      analysis: {
        category: "Real Estate & Property Platform",
        roles: ["Buyer / Renter", "Listing Agent", "Broker Admin"],
        extractedFeatures: ["Property Search", "Neighborhood Filters", "Listing Details", "Tour Booking"],
        suggestedMissingFeatures: ["Mortgage Calculator", "Saved Favorites", "Virtual 3D Tour"],
        followUpQuestions: ["Are listings primarily for residential sales, rentals, or commercial?"],
        designSystemNote: "Filterable property grid with clear pricing, specs, and tour request forms.",
      },
      theme: baseTheme("topbar"),
      screens: [
        {
          id: "home",
          name: "Explore Properties",
          route: "/",
          description: "Search homes, apartments, and featured listings.",
          blocks: [
            { id: "re1", type: "Hero", title: "Find Your Next Home (Demo)", subtitle: "Verified residential and commercial listings with instant tour scheduling.", ctaLabel: "Browse Listings", targetScreenId: "listings" },
            { id: "re2", type: "Input", title: "Search city, neighborhood, or ZIP...", span: "half" },
            { id: "re3", type: "Dropdown", title: "Property Type", items: ["All Types", "Apartments", "Villas", "Commercial"], span: "half" },
            { id: "re4", type: "ProductCard", title: "Featured Homes (Demo)", items: ["Skyline Loft · $420k", "Oakwood Villa · $780k", "Metro Studio · $2,100/mo"], ctaLabel: "View Property", targetScreenId: "tour" },
          ],
        },
        {
          id: "listings",
          name: "Listings",
          route: "/listings",
          description: "Compare prices, sq ft, and agent ratings.",
          blocks: [
            { id: "re5", type: "Table", title: "Available Properties (Demo)", columns: ["Property", "Area", "Price", "Status"], rows: [["Skyline Loft", "1,450 sqft", "$420,000", "Available"], ["Oakwood Villa", "2,800 sqft", "$780,000", "Open House"]] },
          ],
        },
        {
          id: "tour",
          name: "Book a Tour",
          route: "/book-tour",
          description: "Schedule an in-person or video walkthrough.",
          blocks: [
            { id: "re6", type: "Form", title: "Schedule Property Viewing (Demo)", items: ["Full Name", "Email Address", "Preferred Date"], ctaLabel: "Request Tour" },
          ],
        },
      ],
    };
  }

  if (isFitness) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "PulseFit Tracker", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Athletes, gym members & personal trainers", 120),
      analysis: {
        category: "Fitness & Wellness App",
        roles: ["Member", "Coach / Trainer"],
        extractedFeatures: ["Workout Plans", "Daily Calories & Macros", "Progress Charts", "Session Logging"],
        suggestedMissingFeatures: ["Wearable Sync", "Rest Timer", "Weekly Streak Badges"],
        followUpQuestions: ["Will users follow pre-built workout programs or log custom sets?"],
        designSystemNote: "High-energy accent colors, daily KPI stats, and quick workout logging.",
      },
      theme: baseTheme("bottom-tabs"),
      screens: [
        {
          id: "today",
          name: "Today",
          route: "/today",
          description: "Daily targets, calories, and active workout plan.",
          blocks: [
            { id: "ft1", type: "StatsCard", title: "Daily Activity (Demo)", metrics: [{ label: "Calories", value: "1,840", delta: "Goal: 2,200" }, { label: "Workouts", value: "4/5", delta: "This week" }, { label: "Active Min", value: "52m", delta: "+10m" }] },
            { id: "ft2", type: "Chart", title: "Weekly Training Volume (Demo)" },
          ],
        },
        {
          id: "workouts",
          name: "Workouts",
          route: "/workouts",
          description: "Strength, cardio, and mobility routines.",
          blocks: [
            { id: "ft3", type: "Tabs", title: "Focus", items: ["All", "Strength", "Cardio", "Mobility"] },
            { id: "ft4", type: "Table", title: "Today's Routine (Demo)", columns: ["Exercise", "Sets", "Reps", "Load"], rows: [["Barbell Squat", "4", "8", "80 kg"], ["Incline Press", "3", "10", "55 kg"]] },
          ],
        },
      ],
    };
  }

  if (isBooking) {
    return {
      id: `ui-${Date.now()}`,
      projectName: safeText(input.projectName, "ReserveNow Booking", 80),
      description: safeText(input.prompt, "", 500),
      platform,
      targetAudience: safeText(input.targetAudience, "Guests, travelers & service providers", 120),
      analysis: {
        category: "Booking & Reservations Platform",
        roles: ["Customer / Guest", "Host / Provider"],
        extractedFeatures: ["Availability Search", "Service / Room Selection", "Instant Reservation", "My Bookings"],
        suggestedMissingFeatures: ["Cancellation Policy", "Calendar Sync", "Automated Reminders"],
        followUpQuestions: ["Do bookings require instant confirmation or host approval?"],
        designSystemNote: "Clean search bar, clear pricing cards, and streamlined reservation form.",
      },
      theme: baseTheme("topbar"),
      screens: [
        {
          id: "explore",
          name: "Explore",
          route: "/",
          description: "Discover available slots, stays, or services.",
          blocks: [
            { id: "bk1", type: "Hero", title: "Book Your Next Experience (Demo)", subtitle: "Instant availability, transparent pricing, and verified reviews.", ctaLabel: "Check Availability", targetScreenId: "reserve" },
            { id: "bk2", type: "ProductCard", title: "Popular Options (Demo)", items: ["Standard Suite · $120", "Deluxe Package · $210", "VIP Experience · $340"], ctaLabel: "Reserve Now", targetScreenId: "reserve" },
          ],
        },
        {
          id: "reserve",
          name: "Reserve Slot",
          route: "/reserve",
          description: "Select date, guests, and confirm booking.",
          blocks: [
            { id: "bk3", type: "Form", title: "Reservation Details (Demo)", items: ["Guest Full Name", "Email Address", "Check-in Date & Guests"], ctaLabel: "Confirm Reservation" },
          ],
        },
      ],
    };
  }

  // Default: E-Commerce or Topic-Aware Custom App
  const subject = extractPromptSubject(input.prompt);
  return {
    id: `ui-${Date.now()}`,
    projectName: safeText(input.projectName, isEcommerce ? "UrbanCraft Store" : subject, 80),
    description: safeText(input.prompt, "", 500),
    platform,
    targetAudience: safeText(input.targetAudience, "End users & customers", 120),
    analysis: {
      category: isEcommerce ? "E-Commerce Platform" : `${subject} Application`,
      roles: ["Customer / End User", "Administrator"],
      extractedFeatures: isEcommerce
        ? ["Home & Discovery", "Catalog / Listings", "Item Details", "Cart / Checkout", "Account Profile"]
        : [`${subject} Overview`, "Search & Browse", "Action / Request Form"],
      suggestedMissingFeatures: ["Search & Filtering", "Email / Push Notifications", "Admin Management Panel"],
      followUpQuestions: [
        "Which primary platform should launch first (Web, Android, iOS)?",
        "Do you need online payments or third-party API integrations?",
      ],
      designSystemNote: "Modular cards with clear primary CTAs, structured tables, and responsive navigation.",
    },
    theme: baseTheme("topbar"),
    screens: isEcommerce
      ? [
          {
            id: "home",
            name: "Home",
            route: "/",
            description: "Primary storefront showcase and featured products.",
            blocks: [
              { id: "c1", type: "Hero", title: safeText(input.projectName, "UrbanCraft Store", 60), subtitle: "Curated products with fast checkout (Demo).", ctaLabel: "Browse Catalog", targetScreenId: "catalog" },
              { id: "c2", type: "ProductCard", title: "Featured Products (Demo)", items: ["Minimalist Desk Lamp · $49", "Studio Headphones · $129", "Leather Sleeve · $39"], ctaLabel: "View Product", targetScreenId: "details" },
              { id: "c4", type: "Footer", title: "Store Footer", items: ["Shipping", "Returns", "Support", "Privacy"] },
            ],
          },
          {
            id: "catalog",
            name: "Catalog",
            route: "/catalog",
            description: "Searchable and filterable product grid.",
            blocks: [
              { id: "c5", type: "Input", title: "Search products...", span: "half" },
              { id: "c6", type: "Dropdown", title: "Category Filter", items: ["All Items", "Featured", "New Arrivals"], span: "half" },
              { id: "c7", type: "ProductCard", title: "Collection (Demo)", items: ["Workspace Kit", "Audio Gear", "Travel Pack"], ctaLabel: "Inspect Item", targetScreenId: "details" },
            ],
          },
          {
            id: "details",
            name: "Product Details",
            route: "/details",
            description: "Detailed specifications and add-to-cart CTA.",
            blocks: [
              { id: "c8", type: "Card", title: "Selected Product Overview (Demo)", subtitle: "In stock · Free 2-day shipping · 1-year warranty", ctaLabel: "Proceed to Checkout", targetScreenId: "checkout" },
            ],
          },
          {
            id: "checkout",
            name: "Checkout",
            route: "/checkout",
            description: "Shipping and payment confirmation flow.",
            blocks: [
              { id: "c9", type: "Form", title: "Complete Order (Demo)", items: ["Full Name", "Email Address", "Shipping Address"], ctaLabel: "Confirm Order" },
            ],
          },
        ]
      : [
          {
            id: "home",
            name: "Overview",
            route: "/",
            description: `Primary workspace for ${subject}.`,
            blocks: [
              { id: "c1", type: "Hero", title: safeText(input.projectName, subject, 60), subtitle: safeText(input.prompt, `Interactive prototype for ${subject}.`, 160), ctaLabel: "Explore Workspace", targetScreenId: "browse" },
              { id: "c2", type: "StatsCard", title: `${subject} Pulse (Demo)`, metrics: [{ label: "Active Items", value: "128", delta: "+14%" }, { label: "Completion", value: "91%", delta: "On Track" }] },
            ],
          },
          {
            id: "browse",
            name: `Browse ${subject}`,
            route: "/browse",
            description: `Searchable directory for ${subject}.`,
            blocks: [
              { id: "c3", type: "Input", title: `Search ${subject.toLowerCase()}...` },
              { id: "c4", type: "Table", title: `${subject} Directory (Demo)`, columns: ["Name", "Category", "Status"], rows: [[`${subject} Item 1`, "Primary", "Active"], [`${subject} Item 2`, "Secondary", "Pending"]] },
            ],
          },
          {
            id: "action",
            name: "Create / Submit",
            route: "/create",
            description: `Submit or configure a new ${subject.toLowerCase()} entry.`,
            blocks: [
              { id: "c5", type: "Form", title: `New ${subject} Entry (Demo)`, items: ["Title / Name", "Email Address", "Notes"], ctaLabel: "Submit" },
            ],
          },
        ],
  };
}

/**
 * Applies natural-language theme, layout, and screen modifications cleanly while preserving other screens.
 */
export function applyRuleBasedModification(spec: UiProjectSpec, instruction: string): UiProjectSpec {
  const lower = instruction.toLowerCase();
  const next: UiProjectSpec = JSON.parse(JSON.stringify(spec)) as UiProjectSpec;

  if (/light\s*mode|light\s*theme|bright/.test(lower)) {
    next.theme.mode = "light";
    Object.assign(next.theme, getThemeDefaults("light"));
  } else if (/dark\s*mode|dark\s*theme|black/.test(lower)) {
    next.theme.mode = "dark";
    Object.assign(next.theme, getThemeDefaults("dark"));
  }

  if (/purple|violet/.test(lower)) next.theme.primaryColor = "#8B5CF6";
  if (/emerald|green/.test(lower)) next.theme.primaryColor = "#10B981";
  if (/blue|indigo/.test(lower)) next.theme.primaryColor = "#555BFF";
  if (/orange|amber/.test(lower)) next.theme.primaryColor = "#F59E0B";
  if (/rose|pink|red/.test(lower)) next.theme.primaryColor = "#EC4899";
  if (/cyan|teal/.test(lower)) next.theme.secondaryColor = "#06B6D4";

  if (/sidebar/.test(lower)) next.theme.navigationStyle = "sidebar";
  if (/top\s*bar|navbar|header/.test(lower)) next.theme.navigationStyle = "topbar";
  if (/bottom\s*tab|mobile\s*tab/.test(lower)) next.theme.navigationStyle = "bottom-tabs";

  if (/pill|round/.test(lower)) next.theme.borderRadius = "pill";
  if (/sharp|square/.test(lower)) next.theme.borderRadius = "sharp";

  if (/compact/.test(lower)) next.theme.spacing = "compact";
  if (/spacious|airy|breathing/.test(lower)) next.theme.spacing = "spacious";

  if (/mono|terminal|developer/.test(lower)) next.theme.fontFamily = "mono";
  if (/serif|editorial/.test(lower)) next.theme.fontFamily = "serif";

  if (/analytics/.test(lower) && !next.screens.some((s) => s.id === "analytics")) {
    next.screens.push({
      id: `analytics-${Date.now()}`,
      name: "Analytics",
      route: "/analytics",
      description: "Added analytics view with KPIs and trend chart.",
      blocks: [
        {
          id: `an-stat-${Date.now()}`,
          type: "StatsCard",
          title: "Performance Summary (Demo)",
          metrics: [
            { label: "Conversion", value: "4.8%", delta: "+0.9%" },
            { label: "Active Users", value: "1,290", delta: "+14%" },
          ],
        },
        { id: `an-chart-${Date.now()}`, type: "Chart", title: "Growth Trend (Demo)", subtitle: "Weekly engagement breakdown" },
      ],
    });
  }

  if (/customer|client\s*management/.test(lower) && !next.screens.some((s) => s.id === "customers")) {
    next.screens.push({
      id: `customers-${Date.now()}`,
      name: "Customers",
      route: "/customers",
      description: "Customer management directory and status table.",
      blocks: [
        { id: `cu-in-${Date.now()}`, type: "Input", title: "Search customers..." },
        {
          id: `cu-tbl-${Date.now()}`,
          type: "Table",
          title: "Customer Directory (Demo)",
          columns: ["Customer", "Plan", "Status", "MRR"],
          rows: [
            ["Acme Corp", "Enterprise", "Active", "$1,200"],
            ["BrightLabs", "Growth", "Active", "$290"],
          ],
        },
      ],
    });
  }

  if (/login|sign\s*in/.test(lower) && !next.screens.some((s) => /login|auth/.test(s.id))) {
    return enrichSpecFromPrompt(next, instruction);
  }
  if (/signup|sign\s*up|register|notification|billing|payment|setting|profile/.test(lower)) {
    return enrichSpecFromPrompt(next, instruction);
  }

  if (/simpler|minimal|clean/.test(lower) && next.screens[0]?.blocks.length > 2) {
    next.screens[0].blocks = next.screens[0].blocks.slice(0, 2);
  }

  next.updatedAt = new Date().toISOString();
  return next;
}
