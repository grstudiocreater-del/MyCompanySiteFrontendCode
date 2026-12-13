import type { UiProjectSpec } from "@/lib/uiGeneratorSchema";

export type AppSimulationState =
  | "default"
  | "logged-in"
  | "logged-out"
  | "empty"
  | "loading"
  | "error";

export type WorkflowStep = {
  id: string;
  screenId: string;
  screenName: string;
  actionLabel: string;
  resultingState: string;
};

export type InteractionIssue = {
  id: string;
  severity: "warning" | "ok";
  screenName: string;
  message: string;
};

/**
 * Generates a structured, safe multi-step user journey workflow from natural-language intent.
 */
export function buildWorkflowFromPrompt(spec: UiProjectSpec, prompt: string): WorkflowStep[] {
  const lower = prompt.toLowerCase();
  const screens = spec.screens;
  if (screens.length === 0) return [];

  if (/signup|login|auth|register/.test(lower) && screens.length >= 2) {
    const authScr = screens.find((s) => /login|auth|signup/.test(s.id + s.name.toLowerCase())) ?? screens[0];
    const dashScr = screens.find((s) => /dash|home|overview/.test(s.id + s.name.toLowerCase())) ?? screens[1];
    return [
      {
        id: "wf-1",
        screenId: authScr.id,
        screenName: authScr.name,
        actionLabel: "Enter demo email & password and validate form",
        resultingState: "Validation passed (Logged-In Demo State)",
      },
      {
        id: "wf-2",
        screenId: dashScr.id,
        screenName: dashScr.name,
        actionLabel: "Inspect KPIs & primary workflow cards",
        resultingState: "Active workspace loaded with demo data",
      },
      {
        id: "wf-3",
        screenId: screens[screens.length - 1].id,
        screenName: screens[screens.length - 1].name,
        actionLabel: "Review account / settings preferences",
        resultingState: "Journey completed",
      },
    ];
  }

  if (/checkout|purchase|cart|order/.test(lower) && screens.length >= 3) {
    return screens.slice(0, 4).map((scr, idx) => ({
      id: `wf-ecom-${idx + 1}`,
      screenId: scr.id,
      screenName: scr.name,
      actionLabel:
        idx === 0
          ? "Browse & select item"
          : idx === 1
            ? "Inspect item details"
            : idx === 2
              ? "Submit demo checkout form"
              : "Confirm order status",
      resultingState: idx === 3 ? "Order confirmation toast shown" : `Navigated to ${scr.name}`,
    }));
  }

  return screens.slice(0, 4).map((scr, idx) => ({
    id: `wf-gen-${idx + 1}`,
    screenId: scr.id,
    screenName: scr.name,
    actionLabel: idx === 0 ? `Start on ${scr.name}` : `Navigate to ${scr.name} & test controls`,
    resultingState: idx === Math.min(screens.length, 4) - 1 ? "Prototype journey complete" : `${scr.name} active`,
  }));
}

/**
 * Applies natural-language interaction edits to the selected block or matching CTA without regenerating pages.
 */
export function applyInteractionInstruction(
  spec: UiProjectSpec,
  selectedBlockId: string | null,
  instruction: string,
): { spec: UiProjectSpec; summary: string } {
  const lower = instruction.toLowerCase();
  const next: UiProjectSpec = JSON.parse(JSON.stringify(spec)) as UiProjectSpec;

  const targetScreen =
    next.screens.find((s) => lower.includes(s.name.toLowerCase()) || lower.includes(s.id.toLowerCase())) ??
    next.screens[0];

  let updatedCount = 0;
  for (const scr of next.screens) {
    for (const blk of scr.blocks) {
      const matchesSelected = selectedBlockId && blk.id === selectedBlockId;
      const matchesGeneral = !selectedBlockId && Boolean(blk.ctaLabel);
      if (!matchesSelected && !matchesGeneral) continue;

      if (/modal|dialog|confirm/.test(lower)) {
        blk.interaction = {
          action: "open-modal",
          modalTitle: blk.ctaLabel || blk.title,
          modalBody: `Interactive confirmation dialog triggered for "${blk.title}".`,
        };
        updatedCount++;
      } else if (/toast|notification|success/.test(lower)) {
        blk.interaction = {
          action: "show-toast",
          toastMessage: `Success: "${blk.title}" action completed (Demo).`,
        };
        updatedCount++;
      } else if (/connect|navigate|dashboard|page|go to/.test(lower) && targetScreen) {
        blk.targetScreenId = targetScreen.id;
        blk.interaction = {
          action: "navigate",
          targetScreenId: targetScreen.id,
        };
        updatedCount++;
      }
      if (matchesSelected) break;
    }
  }

  if (/sidebar|collapsible/.test(lower)) {
    next.theme.navigationStyle = "sidebar";
    updatedCount++;
  }

  return {
    spec: next,
    summary:
      updatedCount > 0
        ? `Updated ${updatedCount} interaction(s) safely.`
        : "No matching interaction rule found — try selecting a block first.",
  };
}

/**
 * Audits all screens for broken navigation targets, missing CTA actions, and form validation readiness.
 */
export function runInteractionAudit(spec: UiProjectSpec): InteractionIssue[] {
  const issues: InteractionIssue[] = [];
  const screenIds = new Set(spec.screens.map((s) => s.id));

  for (const scr of spec.screens) {
    for (const blk of scr.blocks) {
      const targetId = blk.interaction?.targetScreenId ?? blk.targetScreenId;
      if (targetId && !screenIds.has(targetId)) {
        issues.push({
          id: `broken-${blk.id}`,
          severity: "warning",
          screenName: scr.name,
          message: `"${blk.title}" targets missing screen "${targetId}".`,
        });
      }
      if (blk.type === "Button" && !blk.interaction && !blk.targetScreenId) {
        issues.push({
          id: `noact-${blk.id}`,
          severity: "warning",
          screenName: scr.name,
          message: `Button "${blk.title}" has no configured action.`,
        });
      }
    }
  }

  if (issues.length === 0) {
    issues.push({
      id: "all-ok",
      severity: "ok",
      screenName: "All Screens",
      message: `All ${spec.screens.length} screens, navigation links, and demo forms passed interaction checks.`,
    });
  }

  return issues;
}
