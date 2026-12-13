import { getThemeDefaults, type UiProjectSpec, type UiScreen } from "@/lib/uiGeneratorSchema";

export type QaCategory = "design" | "responsive" | "interaction" | "accessibility" | "consistency";
export type QaSeverity = "critical" | "warning" | "info";
export type QaIssueKind = "verified" | "advisory";

export type QaIssue = {
  id: string;
  kind: QaIssueKind;
  category: QaCategory;
  severity: QaSeverity;
  screenId: string;
  screenName: string;
  blockId?: string;
  blockTitle?: string;
  viewport: "all" | "desktop" | "laptop" | "tablet" | "mobile";
  description: string;
  recommendation: string;
  expectedResult: string;
  fixLabel?: string;
  applyFix?: (spec: UiProjectSpec) => UiProjectSpec;
};

export type PageQaReport = {
  screenId: string;
  screenName: string;
  status: "Pass" | "Needs Attention" | "Critical";
  issueCount: number;
  criticalCount: number;
};

export type ProjectQaReport = {
  checkedAt: string;
  pagesChecked: number;
  issues: QaIssue[];
  pageReports: PageQaReport[];
};

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
  if (Number.isNaN(num)) return [0, 0, 0];
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(fgHex: string, bgHex: string): number {
  const l1 = relativeLuminance(fgHex);
  const l2 = relativeLuminance(bgHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Evaluates a single screen and returns deterministic verified failures + advisory AI design suggestions.
 */
export function auditScreen(spec: UiProjectSpec, scr: UiScreen): QaIssue[] {
  const issues: QaIssue[] = [];
  const screenIds = new Set(spec.screens.map((s) => s.id));

  // 1. Accessibility: Color contrast ratio (WCAG AA >= 4.5 for normal text)
  const ratio = getContrastRatio(spec.theme.textColor, spec.theme.backgroundColor);
  if (ratio < 4.5) {
    issues.push({
      id: `a11y-contrast-${scr.id}`,
      kind: "verified",
      category: "accessibility",
      severity: "critical",
      screenId: scr.id,
      screenName: scr.name,
      viewport: "all",
      description: `Text-to-background contrast ratio is ${ratio.toFixed(2)}:1 (below WCAG AA 4.5:1).`,
      recommendation: "Restore high-contrast foreground and background tokens for the active theme mode.",
      expectedResult: "Achieves >= 4.5:1 readable text contrast across all screens.",
      fixLabel: "Fix Contrast Tokens",
      applyFix: (s) => ({ ...s, theme: { ...s.theme, ...getThemeDefaults(s.theme.mode) } }),
    });
  }

  // 2. Responsive: Bottom tabs truncation (>4 screens) or topbar crowding (>5 screens)
  if (spec.theme.navigationStyle === "bottom-tabs" && spec.screens.length > 4) {
    issues.push({
      id: `resp-tabs-${scr.id}`,
      kind: "verified",
      category: "responsive",
      severity: "warning",
      screenId: scr.id,
      screenName: scr.name,
      viewport: "mobile",
      description: `Bottom-tabs navigation only displays 4 screens, hiding ${spec.screens.length - 4} route(s).`,
      recommendation: "Switch to Sidebar navigation (auto-collapses to a mobile drawer on 375px viewports).",
      expectedResult: "All routes remain accessible on both desktop and mobile.",
      fixLabel: "Switch to Sidebar",
      applyFix: (s) => ({ ...s, theme: { ...s.theme, navigationStyle: "sidebar" } }),
    });
  }

  // 3. Block-level checks
  const seenTitles = new Set<string>();
  for (const blk of scr.blocks) {
    // Missing title / accessible heading
    if (!blk.title.trim()) {
      issues.push({
        id: `a11y-title-${blk.id}`,
        kind: "verified",
        category: "accessibility",
        severity: "critical",
        screenId: scr.id,
        screenName: scr.name,
        blockId: blk.id,
        blockTitle: blk.type,
        viewport: "all",
        description: `${blk.type} component is missing a visible title/label.`,
        recommendation: "Add a descriptive title so screen readers and users understand this section.",
        expectedResult: "Clear semantic heading and accessible context.",
      });
    }

    // Interaction: Broken navigation target
    const targetId = blk.interaction?.targetScreenId ?? blk.targetScreenId;
    if (targetId && !screenIds.has(targetId)) {
      issues.push({
        id: `inter-broken-${blk.id}`,
        kind: "verified",
        category: "interaction",
        severity: "critical",
        screenId: scr.id,
        screenName: scr.name,
        blockId: blk.id,
        blockTitle: blk.title,
        viewport: "all",
        description: `"${blk.title}" points to a deleted or missing screen ("${targetId}").`,
        recommendation: `Re-link "${blk.title}" to an existing screen such as "${spec.screens[0]?.name}".`,
        expectedResult: "Clicking the CTA navigates cleanly without a dead link.",
        fixLabel: "Link to Home Screen",
        applyFix: (s) => ({
          ...s,
          screens: s.screens.map((sc) =>
            sc.id === scr.id
              ? {
                  ...sc,
                  blocks: sc.blocks.map((b) =>
                    b.id === blk.id
                      ? {
                          ...b,
                          targetScreenId: s.screens[0]?.id,
                          interaction: { action: "navigate", targetScreenId: s.screens[0]?.id },
                        }
                      : b,
                  ),
                }
              : sc,
          ),
        }),
      });
    }

    // Interaction: Button without action
    if (blk.type === "Button" && (!blk.interaction || blk.interaction.action === "none") && !blk.targetScreenId) {
      issues.push({
        id: `inter-noact-${blk.id}`,
        kind: "verified",
        category: "interaction",
        severity: "warning",
        screenId: scr.id,
        screenName: scr.name,
        blockId: blk.id,
        blockTitle: blk.title,
        viewport: "all",
        description: `Button "${blk.title}" has no configured prototype interaction.`,
        recommendation: "Attach a toast notification, modal, or page navigation handler.",
        expectedResult: "Users can click the button and observe immediate prototype feedback.",
        fixLabel: "Add Toast Action",
        applyFix: (s) => ({
          ...s,
          screens: s.screens.map((sc) =>
            sc.id === scr.id
              ? {
                  ...sc,
                  blocks: sc.blocks.map((b) =>
                    b.id === blk.id
                      ? { ...b, interaction: { action: "show-toast", toastMessage: `Triggered ${blk.title}` } }
                      : b,
                  ),
                }
              : sc,
          ),
        }),
      });
    }

    // Responsive: Wide table on mobile
    if (blk.type === "Table" && (blk.columns?.length ?? 0) >= 5) {
      issues.push({
        id: `resp-tbl-${blk.id}`,
        kind: "advisory",
        category: "responsive",
        severity: "info",
        screenId: scr.id,
        screenName: scr.name,
        blockId: blk.id,
        blockTitle: blk.title,
        viewport: "mobile",
        description: `Table "${blk.title}" has ${blk.columns?.length} columns, requiring horizontal scroll on 375px mobile.`,
        recommendation: "Keep 3–4 primary columns or enable compact font scale for mobile readability.",
        expectedResult: "Cleaner table fit with minimal horizontal scrolling.",
      });
    }

    // Consistency: Custom block overrides
    if (blk.align === "center" || blk.padding === "lg" || blk.padding === "sm") {
      issues.push({
        id: `cons-ovr-${blk.id}`,
        kind: "advisory",
        category: "consistency",
        severity: "info",
        screenId: scr.id,
        screenName: scr.name,
        blockId: blk.id,
        blockTitle: blk.title,
        viewport: "all",
        description: `"${blk.title}" uses custom alignment/padding that differs from global tokens.`,
        recommendation: "Normalize alignment and padding to match the project design system.",
        expectedResult: "Uniform spacing and alignment across all pages.",
        fixLabel: "Normalize Block",
        applyFix: (s) => ({
          ...s,
          screens: s.screens.map((sc) =>
            sc.id === scr.id
              ? {
                  ...sc,
                  blocks: sc.blocks.map((b) => (b.id === blk.id ? { ...b, align: "left", padding: "md" } : b)),
                }
              : sc,
          ),
        }),
      });
    }

    if (seenTitles.has(blk.title)) {
      issues.push({
        id: `cons-dup-${blk.id}`,
        kind: "advisory",
        category: "consistency",
        severity: "warning",
        screenId: scr.id,
        screenName: scr.name,
        blockId: blk.id,
        blockTitle: blk.title,
        viewport: "all",
        description: `Duplicate section title "${blk.title}" appears more than once on ${scr.name}.`,
        recommendation: "Rename or remove the duplicate section to avoid user confusion.",
        expectedResult: "Distinct, purposeful sections on the screen.",
      });
    }
    seenTitles.add(blk.title);
  }

  // 4. Design Quality: Competing elements (>6 blocks)
  if (scr.blocks.length > 6) {
    issues.push({
      id: `des-dense-${scr.id}`,
      kind: "advisory",
      category: "design",
      severity: "warning",
      screenId: scr.id,
      screenName: scr.name,
      viewport: "all",
      description: `${scr.name} has ${scr.blocks.length} sections, which can create competing visual focal points.`,
      recommendation: "Use compact spacing or split secondary sections onto a dedicated sub-page.",
      expectedResult: "Clearer visual hierarchy and faster scanning.",
      fixLabel: "Use Compact Spacing",
      applyFix: (s) => ({ ...s, theme: { ...s.theme, spacing: "compact" } }),
    });
  }

  return issues;
}

/**
 * Runs a full project-wide QA audit across every generated screen.
 */
export function runProjectQaAudit(spec: UiProjectSpec): ProjectQaReport {
  const allIssues: QaIssue[] = [];
  const pageReports: PageQaReport[] = [];

  for (const scr of spec.screens) {
    const scrIssues = auditScreen(spec, scr);
    allIssues.push(...scrIssues);
    const crit = scrIssues.filter((i) => i.severity === "critical").length;
    pageReports.push({
      screenId: scr.id,
      screenName: scr.name,
      status: crit > 0 ? "Critical" : scrIssues.length > 0 ? "Needs Attention" : "Pass",
      issueCount: scrIssues.length,
      criticalCount: crit,
    });
  }

  return {
    checkedAt: new Date().toLocaleTimeString(),
    pagesChecked: spec.screens.length,
    issues: allIssues,
    pageReports,
  };
}

export function exportQaReportMarkdown(spec: UiProjectSpec, report: ProjectQaReport): string {
  const lines = [
    `# QA Audit Report — ${spec.projectName}`,
    `- Checked At: ${report.checkedAt}`,
    `- Pages Audited: ${report.pagesChecked}`,
    `- Total Issues Detected: ${report.issues.length}`,
    "",
    "## Page-Level Summary",
    ...report.pageReports.map(
      (p) => `- **${p.screenName}**: ${p.status} (${p.issueCount} issue(s), ${p.criticalCount} critical)`,
    ),
    "",
    "## Detailed Findings",
    ...(report.issues.length === 0
      ? ["- No issues detected."]
      : report.issues.map(
          (i) =>
            `- **[${i.severity.toUpperCase()} · ${i.kind.toUpperCase()} · ${i.category}] ${i.screenName}** — ${i.description}\n  - *Recommendation:* ${i.recommendation}`,
        )),
  ];
  return lines.join("\n");
}
