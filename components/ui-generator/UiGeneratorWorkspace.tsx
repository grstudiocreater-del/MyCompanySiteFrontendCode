"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Icon } from "@/components/ui/Icon";
import {
  ControlledPreviewRenderer,
  type PreviewViewport,
} from "@/components/ui-generator/ControlledPreviewRenderer";
import { brand } from "@/lib/brand";
import { generateHtmlCssCode, generateReactComponentCode } from "@/lib/uiGeneratorExport";
import { analyzeReferenceImage, type ExtractedImageStyle } from "@/lib/uiImageAnalyzer";
import {
  applyComponentIntelligence,
  applyDesignDirection,
  applyOneClickImprovement,
  buildCreativeDirectorPlan,
  COLOR_PALETTE_PRESETS,
  DESIGN_DIRECTIONS,
  evaluateDesignQuality,
  ONE_CLICK_IMPROVEMENTS,
  type ComponentActionId,
  type DesignDirectionId,
} from "@/lib/uiDesignIntelligence";
import {
  applyInteractionInstruction,
  buildWorkflowFromPrompt,
  runInteractionAudit,
  type AppSimulationState,
  type WorkflowStep,
} from "@/lib/uiPrototypingEngine";
import {
  auditScreen,
  exportQaReportMarkdown,
  runProjectQaAudit,
  type ProjectQaReport,
  type QaCategory,
} from "@/lib/uiQaEngine";
import {
  APPROVED_COMPONENT_TYPES,
  buildRuleBasedUiSpec,
  getThemeDefaults,
  sanitizeSpec,
  type ApprovedComponentType,
  type BlockAlignment,
  type BorderRadiusStyle,
  type ButtonVariant,
  type CardVariant,
  type FontFamilyStyle,
  type FontSizeScale,
  type InteractionAction,
  type NavigationStyle,
  type ResponsiveVisibility,
  type ShadowStyle,
  type SpacingScale,
  type TargetPlatform,
  type ThemeMode,
  type UiBlock,
  type UiProjectSpec,
} from "@/lib/uiGeneratorSchema";
import { cn } from "@/lib/utils";

const STORAGE_KEY = "gr_ui_generator_saved_v1";
const SNAPSHOTS_KEY = "gr_ui_generator_snapshots_v1";

type VersionSnapshot = {
  id: string;
  label: string;
  createdAt: string;
  spec: UiProjectSpec;
};

const examplePrompts = [
  {
    label: "Project Management",
    name: "AgencyFlow PM",
    prompt:
      "Create a modern project management dashboard for a software development agency with project tracking, team assignments, analytics, and client management.",
    platform: "Web" as TargetPlatform,
  },
  {
    label: "Food Delivery App",
    name: "QuickBite Delivery",
    prompt:
      "I want to build a modern food delivery application with login, restaurants, food categories, cart, payments and order tracking.",
    platform: "Responsive" as TargetPlatform,
  },
  {
    label: "CRM Platform",
    name: "PipelinePro CRM",
    prompt:
      "Build a B2B CRM platform with sales pipeline, customer contacts, deal tracking, revenue forecast charts, and team settings.",
    platform: "Web" as TargetPlatform,
  },
  {
    label: "FinTech Dashboard",
    name: "LedgerFlow Finance",
    prompt:
      "Design a finance and treasury dashboard with account balances, transaction ledger, department budgets, cashflow charts, and approval controls.",
    platform: "Responsive" as TargetPlatform,
  },
  {
    label: "Healthcare Portal",
    name: "CarePulse Clinic",
    prompt:
      "Build a healthcare patient portal with clinic overview, appointment booking, patient records, telehealth schedule, and doctor notes.",
    platform: "Web" as TargetPlatform,
  },
  {
    label: "E-Commerce Store",
    name: "UrbanCraft Store",
    prompt:
      "Create a modern e-commerce storefront with featured products, catalog filters, product details, shopping cart, checkout, and account profile.",
    platform: "Responsive" as TargetPlatform,
  },
];

function downloadTextFile(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

export function UiGeneratorWorkspace() {
  // Idea Input state
  const [projectName, setProjectName] = useState("AgencyFlow PM");
  const [prompt, setPrompt] = useState(examplePrompts[0].prompt);
  const [platform, setPlatform] = useState<TargetPlatform>("Web");
  const [targetAudience, setTargetAudience] = useState("Software agencies, PMs & engineering teams");
  const [themeMode, setThemeMode] = useState<ThemeMode>("dark");
  const [initialStyle, setInitialStyle] = useState<"auto" | DesignDirectionId>("auto");
  const [inputOpen, setInputOpen] = useState(true);

  // Workspace state
  const [spec, setSpec] = useState<UiProjectSpec | null>(null);
  const [history, setHistory] = useState<UiProjectSpec[]>([]);
  const [future, setFuture] = useState<UiProjectSpec[]>([]);
  const [snapshots, setSnapshots] = useState<VersionSnapshot[]>([]);
  const [activeScreenId, setActiveScreenId] = useState<string>("");
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [viewport, setViewport] = useState<PreviewViewport>("desktop");
  const [customWidthPx, setCustomWidthPx] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [zoom, setZoom] = useState<number>(100);
  const [activeDirection, setActiveDirection] = useState<DesignDirectionId | null>(null);
  const [promptHistory, setPromptHistory] = useState<string[]>([]);
  const [referenceNote, setReferenceNote] = useState<string>("");
  const [extractedImage, setExtractedImage] = useState<ExtractedImageStyle | null>(null);
  const [dragBlockIdx, setDragBlockIdx] = useState<number | null>(null);
  const [pendingProposal, setPendingProposal] = useState<{
    title: string;
    rationale: string;
    proposedSpec: UiProjectSpec;
  } | null>(null);
  const [archPlan, setArchPlan] = useState<{
    category: string;
    roles: string[];
    navigationStyle: NavigationStyle;
    pages: Array<{ id: string; name: string; route: string; description: string }>;
  } | null>(null);
  const [leftTab, setLeftTab] = useState<"screens" | "components" | "directions" | "history" | "analysis">("screens");
  const [rightTab, setRightTab] = useState<"theme" | "block" | "ai" | "proto">("theme");
  const [showLeftPanel, setShowLeftPanel] = useState(true);
  const [showRightPanel, setShowRightPanel] = useState(true);
  const [presentationMode, setPresentationMode] = useState(false);
  const [appState, setAppState] = useState<AppSimulationState>("default");
  const [workflowPrompt, setWorkflowPrompt] = useState("");
  const [workflowSteps, setWorkflowSteps] = useState<WorkflowStep[]>([]);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [interactionCmd, setInteractionCmd] = useState("");
  const [qaOpen, setQaOpen] = useState(false);
  const [qaReport, setQaReport] = useState<ProjectQaReport | null>(null);
  const [qaStale, setQaStale] = useState(false);
  const [qaCategoryFilter, setQaCategoryFilter] = useState<"all" | QaCategory>("all");
  const [qaScreenFilter, setQaScreenFilter] = useState<string>("all");
  const [ignoredIssueIds, setIgnoredIssueIds] = useState<Record<string, boolean>>({});
  const [fixedIssueCount, setFixedIssueCount] = useState(0);
  const [modifyPrompt, setModifyPrompt] = useState("");
  const [savedProjects, setSavedProjects] = useState<UiProjectSpec[]>([]);
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);
  const [hasUnsaved, setHasUnsaved] = useState(false);

  // Generation state
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [sourceBadge, setSourceBadge] = useState<string>("");
  const abortRef = useRef<AbortController | null>(null);
  const idCounterRef = useRef(100);
  const nextLocalId = (prefix: string) => `${prefix}-${++idCounterRef.current}`;

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) setSavedProjects(JSON.parse(raw) as UiProjectSpec[]);
        const rawSnaps = localStorage.getItem(SNAPSHOTS_KEY);
        if (rawSnaps) setSnapshots(JSON.parse(rawSnaps) as VersionSnapshot[]);
      } catch {
        // ignore
      }

      try {
        const hash = window.location.hash;
        if (hash.startsWith("#spec=")) {
          const encoded = hash.slice(6);
          const jsonStr = decodeURIComponent(escape(atob(encoded)));
          const parsed = JSON.parse(jsonStr) as Partial<UiProjectSpec>;
          const fallback = buildRuleBasedUiSpec({
            projectName: parsed.projectName ?? "Shared UI Concept",
            prompt: parsed.description ?? "Shared UI concept preview.",
            platform: parsed.platform,
            targetAudience: parsed.targetAudience,
            themeMode: parsed.theme?.mode,
          });
          const safe = sanitizeSpec(parsed, fallback);
          setSpec(safe);
          setActiveScreenId(safe.screens[0]?.id ?? "");
          setInputOpen(false);
          setNotice("Loaded shared read-only preview from URL.");
        } else {
          const showcase = buildRuleBasedUiSpec({
            projectName: examplePrompts[0].name,
            prompt: examplePrompts[0].prompt,
            platform: examplePrompts[0].platform,
            themeMode: "dark",
          });
          setSpec(showcase);
          setActiveScreenId(showcase.screens[0]?.id ?? "");
          setSourceBadge("Live Showcase");
        }
      } catch {
        // ignore malformed share links
      }
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const onBeforeUnload = (e: BeforeUnloadEvent) => {
      if (hasUnsaved) {
        e.preventDefault();
      }
    };
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [hasUnsaved]);

  function showNotice(msg: string) {
    setNotice(msg);
    setTimeout(() => setNotice(""), 3000);
  }

  function commitSpec(next: UiProjectSpec, markUnsaved = true) {
    if (spec) setHistory((prev) => [...prev.slice(-19), spec]);
    setFuture([]);
    setSpec(next);
    if (markUnsaved) setHasUnsaved(true);
    if (qaReport) setQaStale(true);
    if (!next.screens.some((s) => s.id === activeScreenId)) {
      setActiveScreenId(next.screens[0]?.id ?? "");
    }
  }

  async function handleGenerate(event?: FormEvent<HTMLFormElement>) {
    event?.preventDefault();
    if (loading) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setLoadingStage("Analyzing idea & planning screens...");
    setError("");
    setNotice("");

    const enrichedPrompt = referenceNote
      ? `${prompt}\n[Design Reference Note: ${referenceNote}]`
      : prompt;
    setPromptHistory((prev) => [prompt, ...prev.filter((p) => p !== prompt)].slice(0, 8));

    try {
      const res = await fetch("/api/ui-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          mode: "generate",
          projectName,
          prompt: enrichedPrompt,
          platform,
          targetAudience,
          themeMode,
          primaryColor: extractedImage?.primaryColor,
          secondaryColor: extractedImage?.secondaryColor,
          referenceImageDataUrl: extractedImage?.thumbnailDataUrl,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        source?: string;
        spec?: UiProjectSpec;
      } | null;

      if (!res.ok || !data?.ok || !data.spec) {
        setError(data?.error ?? "Unable to generate UI design right now.");
        return;
      }

      const finalGenerated =
        initialStyle === "auto" ? data.spec : applyDesignDirection(data.spec, initialStyle);
      commitSpec(finalGenerated, true);
      setActiveScreenId(finalGenerated.screens[0]?.id ?? "");
      setSelectedBlockId(null);
      if (platform === "Android" || platform === "iOS") setViewport("mobile");
      else if (platform === "Web") setViewport("desktop");
      setInputOpen(false);
      setSourceBadge(data.source === "ai" ? "AI Generated" : "Rule-Based Prototype");
      showNotice(`Generated ${data.spec.screens.length} connected screens.`);
    } catch (err) {
      if ((err as Error)?.name === "AbortError") {
        showNotice("Generation cancelled.");
      } else {
        setError("Network error while generating UI. Please retry.");
      }
    } finally {
      setLoading(false);
      setLoadingStage("");
    }
  }

  async function runModify(instruction: string) {
    if (!spec || !instruction.trim() || loading) return;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setLoadingStage("Applying design modifications...");
    setError("");

    try {
      const res = await fetch("/api/ui-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          mode: "modify",
          prompt: instruction,
          currentSpec: spec,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        spec?: UiProjectSpec;
        error?: string;
        source?: string;
      } | null;
      if (res.ok && data?.ok && data.spec) {
        commitSpec(data.spec, true);
        setModifyPrompt("");
        setSourceBadge(data.source === "ai" ? "AI Modified" : "Rule-Based Update");
        showNotice("Design updated while preserving your other screens.");
      } else {
        setError(data?.error ?? "Unable to apply modification.");
      }
    } catch (err) {
      if ((err as Error)?.name !== "AbortError") {
        setError("Network error while modifying UI.");
      }
    } finally {
      setLoading(false);
      setLoadingStage("");
    }
  }

  function handleModify(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void runModify(modifyPrompt);
  }

  function undo() {
    if (history.length === 0 || !spec) return;
    const prev = history[history.length - 1];
    setHistory((h) => h.slice(0, -1));
    setFuture((f) => [spec, ...f]);
    setSpec(prev);
    setActiveScreenId(prev.screens[0]?.id ?? "");
    setHasUnsaved(true);
  }

  function redo() {
    if (future.length === 0 || !spec) return;
    const next = future[0];
    setFuture((f) => f.slice(1));
    setHistory((h) => [...h, spec]);
    setSpec(next);
    setActiveScreenId(next.screens[0]?.id ?? "");
    setHasUnsaved(true);
  }

  const activeScreen =
    spec?.screens.find((s) => s.id === activeScreenId) ?? spec?.screens[0] ?? null;

  const selectedBlock =
    activeScreen?.blocks.find((b) => b.id === selectedBlockId) ?? null;

  function addCustomScreen() {
    if (!spec) return;
    const idx = spec.screens.length + 1;
    const newId = nextLocalId("custom");
    const updated: UiProjectSpec = {
      ...spec,
      screens: [
        ...spec.screens,
        {
          id: newId,
          name: `Screen ${idx}`,
          route: `/screen-${idx}`,
          description: "Custom added screen.",
          blocks: [
            {
              id: nextLocalId("blk"),
              type: "Card",
              title: `Screen ${idx} Overview`,
              subtitle: "Click to customize properties in the right panel.",
            },
          ],
        },
      ],
    };
    commitSpec(updated);
    setActiveScreenId(newId);
  }

  function removeScreen(screenId: string) {
    if (!spec || spec.screens.length <= 1) return;
    const remaining = spec.screens.filter((s) => s.id !== screenId);
    commitSpec({ ...spec, screens: remaining });
    if (activeScreenId === screenId) setActiveScreenId(remaining[0]?.id ?? "");
  }

  function duplicateScreen(screenId: string) {
    if (!spec) return;
    const target = spec.screens.find((s) => s.id === screenId);
    if (!target) return;
    const newId = nextLocalId("scr");
    const copy = {
      ...target,
      id: newId,
      name: `${target.name} Copy`,
      route: `${target.route}-copy`,
      blocks: target.blocks.map((b) => ({ ...b, id: nextLocalId("blk") })),
    };
    const idx = spec.screens.findIndex((s) => s.id === screenId);
    const nextScreens = [...spec.screens];
    nextScreens.splice(idx + 1, 0, copy);
    commitSpec({ ...spec, screens: nextScreens });
    setActiveScreenId(newId);
  }

  function moveScreen(screenId: string, dir: -1 | 1) {
    if (!spec) return;
    const idx = spec.screens.findIndex((s) => s.id === screenId);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= spec.screens.length) return;
    const nextScreens = [...spec.screens];
    const [moved] = nextScreens.splice(idx, 1);
    nextScreens.splice(target, 0, moved);
    commitSpec({ ...spec, screens: nextScreens });
  }

  function updateActiveScreenMeta(patch: { name?: string; route?: string; description?: string }) {
    if (!spec || !activeScreen) return;
    commitSpec({
      ...spec,
      screens: spec.screens.map((s) => (s.id === activeScreen.id ? { ...s, ...patch } : s)),
    });
  }

  function handlePlanArchitecture() {
    if (prompt.trim().length < 5) {
      setError("Please describe your software idea (at least 5 characters) before planning.");
      return;
    }
    setError("");
    const previewSpec = buildRuleBasedUiSpec({
      projectName,
      prompt,
      platform,
      targetAudience,
      themeMode,
    });
    setArchPlan({
      category: previewSpec.analysis.category,
      roles: previewSpec.analysis.roles,
      navigationStyle: previewSpec.theme.navigationStyle,
      pages: previewSpec.screens.map((s) => ({
        id: s.id,
        name: s.name,
        route: s.route,
        description: s.description,
      })),
    });
    showNotice("Architecture plan ready — review, add, rename, or reorder pages before building.");
  }

  async function buildFromArchitecturePlan() {
    if (!archPlan || loading) return;
    const pageSummary = archPlan.pages.map((p) => `${p.name} (${p.route})`).join(", ");
    const plannedPrompt = `${prompt}\n[Required Pages: ${pageSummary}. Preferred Navigation: ${archPlan.navigationStyle}]`;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setLoading(true);
    setLoadingStage("Generating connected pages from your architecture plan...");
    setError("");

    try {
      const res = await fetch("/api/ui-generator", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          mode: "generate",
          projectName,
          prompt: plannedPrompt,
          platform,
          targetAudience,
          themeMode,
          primaryColor: extractedImage?.primaryColor,
          secondaryColor: extractedImage?.secondaryColor,
          referenceImageDataUrl: extractedImage?.thumbnailDataUrl,
        }),
      });
      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        source?: string;
        spec?: UiProjectSpec;
      } | null;

      if (!res.ok || !data?.ok || !data.spec) {
        setError(data?.error ?? "Unable to generate project.");
        return;
      }

      // Reconcile generated screens with the user's edited Architecture Plan pages
      const generatedById = new Map(data.spec.screens.map((s) => [s.id, s]));
      const reconciledScreens = archPlan.pages.map((p, idx) => {
        const matched = generatedById.get(p.id) ?? data.spec!.screens[idx];
        return matched
          ? { ...matched, id: p.id, name: p.name, route: p.route, description: p.description }
          : {
              id: p.id,
              name: p.name,
              route: p.route,
              description: p.description,
              blocks: [
                {
                  id: nextLocalId("blk"),
                  type: "Card" as const,
                  title: p.name,
                  subtitle: p.description,
                },
              ],
            };
      });

      const finalSpec: UiProjectSpec = {
        ...data.spec,
        theme: { ...data.spec.theme, navigationStyle: archPlan.navigationStyle },
        screens: reconciledScreens.length > 0 ? reconciledScreens : data.spec.screens,
      };
      commitSpec(finalSpec, true);
      setActiveScreenId(finalSpec.screens[0]?.id ?? "");
      setArchPlan(null);
      setInputOpen(false);
      setSourceBadge(data.source === "ai" ? "AI Generated" : "Rule-Based Prototype");
      showNotice(`Built ${finalSpec.screens.length} connected pages from your architecture plan.`);
    } catch {
      setError("Network error while building project.");
    } finally {
      setLoading(false);
      setLoadingStage("");
    }
  }

  function resetWorkspace() {
    if (!window.confirm("Reset the current project workspace? Unsaved changes will be cleared.")) return;
    setSpec(null);
    setHistory([]);
    setFuture([]);
    setPendingProposal(null);
    setSelectedBlockId(null);
    setHasUnsaved(false);
    setInputOpen(true);
    showNotice("Workspace reset.");
  }

  function addBlockToActiveScreen(type: ApprovedComponentType) {
    if (!spec || !activeScreen) return;
    const newBlock: UiBlock = {
      id: nextLocalId("blk"),
      type,
      title: `New ${type}`,
      subtitle: type === "StatsCard" || type === "Table" ? undefined : "Editable prototype component",
      ctaLabel: ["Hero", "Card", "Form", "Button", "Modal", "Pricing"].includes(type) ? "Action" : undefined,
      items: ["Tabs", "Dropdown", "ProductCard", "Pricing", "Form", "Badge"].includes(type)
        ? ["Option 1", "Option 2", "Option 3"]
        : undefined,
      metrics:
        type === "StatsCard"
          ? [
              { label: "Metric A", value: "1,240", delta: "+12%" },
              { label: "Metric B", value: "94%", delta: "+3%" },
            ]
          : undefined,
      columns: type === "Table" ? ["Item", "Owner", "Status"] : undefined,
      rows:
        type === "Table"
          ? [
              ["Sample Row 1", "Team A", "Active"],
              ["Sample Row 2", "Team B", "Pending"],
            ]
          : undefined,
      span: "full",
    };

    const updatedScreens = spec.screens.map((scr) =>
      scr.id === activeScreen.id ? { ...scr, blocks: [...scr.blocks, newBlock] } : scr,
    );
    commitSpec({ ...spec, screens: updatedScreens });
    setSelectedBlockId(newBlock.id);
    setRightTab("block");
  }

  function updateSelectedBlock(patch: Partial<UiBlock>) {
    if (!spec || !activeScreen || !selectedBlock) return;
    const updatedScreens = spec.screens.map((scr) =>
      scr.id === activeScreen.id
        ? {
            ...scr,
            blocks: scr.blocks.map((b) => (b.id === selectedBlock.id ? { ...b, ...patch } : b)),
          }
        : scr,
    );
    commitSpec({ ...spec, screens: updatedScreens });
  }

  function moveSelectedBlock(dir: -1 | 1) {
    if (!spec || !activeScreen || !selectedBlock) return;
    const idx = activeScreen.blocks.findIndex((b) => b.id === selectedBlock.id);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= activeScreen.blocks.length) return;
    const nextBlocks = [...activeScreen.blocks];
    const [moved] = nextBlocks.splice(idx, 1);
    nextBlocks.splice(target, 0, moved);
    const updatedScreens = spec.screens.map((scr) =>
      scr.id === activeScreen.id ? { ...scr, blocks: nextBlocks } : scr,
    );
    commitSpec({ ...spec, screens: updatedScreens });
  }

  function duplicateSelectedBlock() {
    if (!spec || !activeScreen || !selectedBlock) return;
    const copy: UiBlock = {
      ...(JSON.parse(JSON.stringify(selectedBlock)) as UiBlock),
      id: nextLocalId("blk"),
      title: `${selectedBlock.title} (Copy)`,
    };
    const idx = activeScreen.blocks.findIndex((b) => b.id === selectedBlock.id);
    const nextBlocks = [...activeScreen.blocks];
    nextBlocks.splice(idx + 1, 0, copy);
    const updatedScreens = spec.screens.map((scr) =>
      scr.id === activeScreen.id ? { ...scr, blocks: nextBlocks } : scr,
    );
    commitSpec({ ...spec, screens: updatedScreens });
    setSelectedBlockId(copy.id);
  }

  function reorderBlocks(fromIdx: number, toIdx: number) {
    if (!spec || !activeScreen || fromIdx === toIdx) return;
    const nextBlocks = [...activeScreen.blocks];
    const [moved] = nextBlocks.splice(fromIdx, 1);
    nextBlocks.splice(toIdx, 0, moved);
    const updatedScreens = spec.screens.map((scr) =>
      scr.id === activeScreen.id ? { ...scr, blocks: nextBlocks } : scr,
    );
    commitSpec({ ...spec, screens: updatedScreens });
  }

  function deleteSelectedBlock() {
    if (!spec || !activeScreen || !selectedBlock) return;
    const updatedScreens = spec.screens.map((scr) =>
      scr.id === activeScreen.id
        ? { ...scr, blocks: scr.blocks.filter((b) => b.id !== selectedBlock.id) }
        : scr,
    );
    commitSpec({ ...spec, screens: updatedScreens });
    setSelectedBlockId(null);
  }

  function saveToBrowser() {
    if (!spec) return;
    const stamped = { ...spec, updatedAt: new Date().toISOString() };
    const nextList = [stamped, ...savedProjects.filter((p) => p.id !== stamped.id)].slice(0, 12);
    setSavedProjects(nextList);
    setSpec(stamped);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextList));
      setHasUnsaved(false);
      setLastSavedAt(new Date().toLocaleTimeString());
      showNotice("Saved concept locally in this browser.");
    } catch {
      showNotice("Unable to save in localStorage.");
    }
  }

  function createSnapshot() {
    if (!spec) return;
    const snap: VersionSnapshot = {
      id: nextLocalId("snap"),
      label: `${spec.projectName} (${spec.screens.length} screens)`,
      createdAt: new Date().toLocaleTimeString(),
      spec: JSON.parse(JSON.stringify(spec)) as UiProjectSpec,
    };
    const nextSnaps = [snap, ...snapshots].slice(0, 15);
    setSnapshots(nextSnaps);
    try {
      localStorage.setItem(SNAPSHOTS_KEY, JSON.stringify(nextSnaps));
    } catch {
      // ignore
    }
    showNotice("Version snapshot saved.");
  }

  async function copyShareLink() {
    if (!spec) return;
    try {
      const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(spec))));
      const url = `${window.location.origin}/ai-ui-generator#spec=${encoded}`;
      await navigator.clipboard.writeText(url);
      showNotice("Copied shareable preview link to clipboard.");
    } catch {
      showNotice("Unable to copy share link in this browser.");
    }
  }

  const requirementsMessage = spec
    ? [
        `Project Name: ${spec.projectName}`,
        `Category: ${spec.analysis.category}`,
        `Platform: ${spec.platform}`,
        `Target Audience: ${spec.targetAudience}`,
        `Theme: ${spec.theme.mode} (${spec.theme.primaryColor} / ${spec.theme.secondaryColor})`,
        `Screens (${spec.screens.length}): ${spec.screens.map((s) => s.name).join(", ")}`,
        `Extracted Features: ${spec.analysis.extractedFeatures.join(", ")}`,
        "",
        `Original Idea:\n${spec.description}`,
      ].join("\n")
    : "";

  const contactHref = spec
    ? `/contact?subject=${encodeURIComponent(`UI Concept Inquiry: ${spec.projectName}`)}&message=${encodeURIComponent(requirementsMessage)}`
    : "/contact";

  const whatsappHref = `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${brand.shortName} team, I generated a UI concept and would like to discuss building it:\n\n${requirementsMessage}`,
  )}`;

  const slugName = spec ? spec.projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-") : "ui-prototype";

  return (
    <div className="space-y-6">
      {/* Collapsible Idea Prompt Header */}
      <div className="rounded-[24px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.45)] sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
              AI Idea-to-UI Studio
            </p>
            {sourceBadge && (
              <span className="rounded-full border border-[#A477FF]/35 bg-[#A477FF]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#A477FF]">
                {sourceBadge}
              </span>
            )}
          </div>
          {spec && (
            <button
              type="button"
              onClick={() => setInputOpen((o) => !o)}
              className="rounded-full border border-[#E8EAF0]/15 px-3 py-1 font-mono text-xs text-[#E8EAF0]/80 hover:border-[#65D9E8]"
            >
              {inputOpen ? "Hide Prompt Brief" : "New Idea / Edit Brief"}
            </button>
          )}
        </div>

        {inputOpen && (
          <form onSubmit={handleGenerate} className="mt-5 space-y-4">
            <div className="flex flex-wrap gap-1.5">
              {examplePrompts.map((ex) => (
                <button
                  key={ex.label}
                  type="button"
                  onClick={() => {
                    setProjectName(ex.name);
                    setPrompt(ex.prompt);
                    setPlatform(ex.platform);
                  }}
                  className="rounded-full border border-[#E8EAF0]/12 bg-[#080A0F]/70 px-3 py-1 font-mono text-[11px] text-[#E8EAF0]/75 hover:border-[#65D9E8]/50 hover:text-white"
                >
                  {ex.label}
                </button>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="uig-name" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                  Project Name
                </label>
                <input
                  id="uig-name"
                  type="text"
                  value={projectName}
                  onChange={(e) => setProjectName(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-3.5 py-2 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="uig-platform" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                  Target Platform
                </label>
                <select
                  id="uig-platform"
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value as TargetPlatform)}
                  className="mt-1.5 w-full rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-3.5 py-2 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
                >
                  <option value="Responsive">Responsive (Web + Mobile)</option>
                  <option value="Web">Web Application</option>
                  <option value="Android">Android</option>
                  <option value="iOS">iOS</option>
                </select>
              </div>
              <div>
                <label htmlFor="uig-audience" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                  Audience &amp; Initial Theme
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="uig-audience"
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="w-full rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 px-3 py-2 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
                  />
                  <select
                    aria-label="Initial Design Style"
                    value={initialStyle}
                    onChange={(e) => setInitialStyle(e.target.value as "auto" | DesignDirectionId)}
                    className="rounded-xl border border-[#E8EAF0]/15 bg-[#080A0F] px-2.5 py-2 font-mono text-[11px] text-[#E8EAF0]"
                  >
                    <option value="auto">Auto Style</option>
                    {DESIGN_DIRECTIONS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => setThemeMode((m) => (m === "dark" ? "light" : "dark"))}
                    className="shrink-0 rounded-xl border border-[#E8EAF0]/15 bg-[#080A0F] px-3 py-2 font-mono text-xs text-[#65D9E8] uppercase"
                  >
                    {themeMode}
                  </button>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="uig-prompt" className="block font-mono text-[11px] text-[#E8EAF0]/75 uppercase">
                Describe Your Software Idea *
              </label>
              <textarea
                id="uig-prompt"
                rows={3}
                required
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your product type, screens, roles, and key workflows..."
                className="mt-1.5 w-full rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F]/85 p-3.5 text-sm text-[#E8EAF0] focus:border-[#555BFF] focus:outline-none"
              />
            </div>

            <div className="space-y-2.5 rounded-xl border border-white/10 bg-[#080A0F]/50 px-3.5 py-2.5 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <label htmlFor="uig-ref-img" className="font-mono text-[11px] text-[#65D9E8] uppercase">
                    Reference Screenshot (Optional):
                  </label>
                  <input
                    id="uig-ref-img"
                    type="file"
                    accept="image/*"
                    onChange={async (e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      try {
                        const extracted = await analyzeReferenceImage(file);
                        setExtractedImage(extracted);
                        setThemeMode(extracted.detectedMode);
                        setReferenceNote(
                          `Adapt layout from "${file.name}" (${extracted.width}x${extracted.height}px, ${extracted.aspectNote}, ${extracted.detectedMode} theme, palette ${extracted.primaryColor} / ${extracted.secondaryColor}).`,
                        );
                        if (spec) {
                          commitSpec({
                            ...spec,
                            theme: {
                              ...spec.theme,
                              mode: extracted.detectedMode,
                              ...getThemeDefaults(extracted.detectedMode),
                              primaryColor: extracted.primaryColor,
                              secondaryColor: extracted.secondaryColor,
                            },
                          });
                        }
                        showNotice(`Picked up ${extracted.detectedMode} theme & palette (${extracted.primaryColor}, ${extracted.secondaryColor}) from image!`);
                      } catch {
                        setError("Could not analyze uploaded image.");
                      }
                    }}
                    className="text-[11px] text-[#E8EAF0]/75 file:mr-2 file:rounded-full file:border-0 file:bg-[#555BFF]/20 file:px-3 file:py-1 file:font-mono file:text-[10px] file:text-white"
                  />
                </div>
                {extractedImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setExtractedImage(null);
                      setReferenceNote("");
                    }}
                    className="font-mono text-[10px] text-rose-300"
                  >
                    Clear Reference
                  </button>
                )}
              </div>

              {extractedImage && (
                <div className="flex flex-wrap items-center gap-3 border-t border-white/10 pt-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={extractedImage.thumbnailDataUrl}
                    alt="Uploaded UI reference preview"
                    className="h-12 w-20 rounded-lg border border-white/15 object-cover"
                  />
                  <div className="space-y-1">
                    <p className="font-mono text-[10px] text-[#E8EAF0]/80">
                      Detected: <strong className="text-white">{extractedImage.detectedMode.toUpperCase()}</strong> · {extractedImage.aspectNote} ({extractedImage.width}×{extractedImage.height})
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#E8EAF0]/75">
                        <span className="size-3 rounded-full border border-white/25" style={{ backgroundColor: extractedImage.primaryColor }} />
                        Primary {extractedImage.primaryColor}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] text-[#E8EAF0]/75">
                        <span className="size-3 rounded-full border border-white/25" style={{ backgroundColor: extractedImage.secondaryColor }} />
                        Secondary {extractedImage.secondaryColor}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-mono text-[11px] text-[#E8EAF0]/55">
                Controlled React component registry · Demo prototype mode (local browser storage).
              </p>
              <div className="flex items-center gap-2">
                {loading && (
                  <button
                    type="button"
                    onClick={() => abortRef.current?.abort()}
                    className="rounded-full border border-rose-500/40 px-4 py-2 font-mono text-xs text-rose-300"
                  >
                    Cancel
                  </button>
                )}
                <button
                  type="button"
                  disabled={loading}
                  onClick={handlePlanArchitecture}
                  className="rounded-full border border-[#65D9E8]/40 bg-[#65D9E8]/10 px-4 py-2 font-mono text-xs text-[#65D9E8] hover:bg-[#65D9E8]/20 disabled:opacity-50"
                >
                  Plan Architecture
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="sheen inline-flex min-h-10 items-center gap-2 rounded-full bg-[#555BFF] px-6 py-2 text-sm font-medium text-white shadow-[0_0_24px_rgba(85,91,255,0.4)] hover:bg-[#6469ff] disabled:opacity-60"
                >
                  <span>{loading ? loadingStage || "Generating..." : "Generate Multi-Screen UI"}</span>
                  {!loading && <Icon name="spark" size={16} />}
                </button>
              </div>
            </div>

            {archPlan && (
              <div className="mt-4 space-y-3 rounded-2xl border border-[#65D9E8]/30 bg-[#080A0F]/85 p-4 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] text-[#65D9E8] uppercase">
                      Project Architecture Plan · {archPlan.category}
                    </p>
                    <p className="mt-0.5 text-[#E8EAF0]/75">
                      Roles: {archPlan.roles.join(" · ")} · Nav: {archPlan.navigationStyle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setArchPlan((prev) =>
                          prev
                            ? {
                                ...prev,
                                pages: [
                                  ...prev.pages,
                                  {
                                    id: nextLocalId("page"),
                                    name: `Page ${prev.pages.length + 1}`,
                                    route: `/page-${prev.pages.length + 1}`,
                                    description: "Custom planned page.",
                                  },
                                ],
                              }
                            : prev,
                        )
                      }
                      className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] text-white"
                    >
                      + Add Page
                    </button>
                    <button
                      type="button"
                      disabled={loading}
                      onClick={() => void buildFromArchitecturePlan()}
                      className="rounded-full bg-[#555BFF] px-4 py-1 font-mono text-[11px] font-semibold text-white"
                    >
                      Build {archPlan.pages.length} Pages
                    </button>
                  </div>
                </div>

                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {archPlan.pages.map((pg, idx) => (
                    <div
                      key={pg.id}
                      className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#171B26]/80 p-2"
                    >
                      <input
                        type="text"
                        value={pg.name}
                        onChange={(e) =>
                          setArchPlan((prev) =>
                            prev
                              ? {
                                  ...prev,
                                  pages: prev.pages.map((p) =>
                                    p.id === pg.id ? { ...p, name: e.target.value } : p,
                                  ),
                                }
                              : prev,
                          )
                        }
                        className="min-w-0 flex-1 rounded border border-white/10 bg-[#080A0F] px-2 py-1 text-xs text-white"
                      />
                      <button
                        type="button"
                        aria-label={`Move ${pg.name} up`}
                        disabled={idx === 0}
                        onClick={() =>
                          setArchPlan((prev) => {
                            if (!prev || idx === 0) return prev;
                            const nextPages = [...prev.pages];
                            const [m] = nextPages.splice(idx, 1);
                            nextPages.splice(idx - 1, 0, m);
                            return { ...prev, pages: nextPages };
                          })
                        }
                        className="rounded border border-white/10 px-1.5 py-0.5 font-mono text-[10px] disabled:opacity-30"
                      >
                        ↑
                      </button>
                      {archPlan.pages.length > 1 && (
                        <button
                          type="button"
                          aria-label={`Remove ${pg.name}`}
                          onClick={() =>
                            setArchPlan((prev) =>
                              prev ? { ...prev, pages: prev.pages.filter((p) => p.id !== pg.id) } : prev,
                            )
                          }
                          className="px-1 text-xs text-rose-400"
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </form>
        )}

        {error && <p role="alert" className="mt-3 text-sm text-rose-400">{error}</p>}
        {notice && <p className="mt-3 font-mono text-xs text-emerald-300">{notice}</p>}
      </div>

      {/* Professional 3-Panel Design Workspace */}
      {spec && activeScreen && (
        <div
          className={cn(
            "space-y-4",
            isFullscreen && "fixed inset-0 z-50 overflow-y-auto bg-[#080A0F] p-4 sm:p-6",
          )}
        >
          {/* Top Editor Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/90 p-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                aria-label="Rename Project"
                value={spec.projectName}
                onChange={(e) => commitSpec({ ...spec, projectName: e.target.value })}
                className="w-36 rounded-full border border-[#E8EAF0]/15 bg-[#080A0F] px-3 py-1 font-mono text-xs text-white focus:border-[#555BFF] focus:outline-none"
              />
              <select
                aria-label="Current Page"
                value={activeScreen.id}
                onChange={(e) => {
                  setActiveScreenId(e.target.value);
                  setSelectedBlockId(null);
                }}
                className="rounded-full border border-[#E8EAF0]/15 bg-[#080A0F] px-2.5 py-1 font-mono text-[11px] text-[#65D9E8]"
              >
                {spec.screens.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={resetWorkspace}
                className="rounded-full border border-rose-500/30 px-2.5 py-1 font-mono text-[10px] text-rose-300"
              >
                Reset
              </button>
              {lastSavedAt && (
                <span className="font-mono text-[10px] text-[#E8EAF0]/50">
                  {hasUnsaved ? "Unsaved edits" : `Saved ${lastSavedAt}`}
                </span>
              )}
            </div>

            {/* Viewport + Custom Width + Zoom Controls */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(["desktop", "tablet", "mobile"] as const).map((vp) => (
                <button
                  key={vp}
                  type="button"
                  aria-pressed={viewport === vp && customWidthPx === 0}
                  onClick={() => {
                    setViewport(vp);
                    setCustomWidthPx(0);
                  }}
                  className={cn(
                    "rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase",
                    viewport === vp && customWidthPx === 0
                      ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                      : "border-[#E8EAF0]/10 bg-[#080A0F] text-[#E8EAF0]/65 hover:text-white",
                  )}
                >
                  {vp}
                </button>
              ))}
              <select
                aria-label="Custom Preview Width"
                value={customWidthPx}
                onChange={(e) => setCustomWidthPx(Number(e.target.value))}
                className="rounded-full border border-[#E8EAF0]/12 bg-[#080A0F] px-2 py-1 font-mono text-[11px] text-[#E8EAF0]/80"
              >
                <option value={0}>Auto W</option>
                <option value={375}>375px</option>
                <option value={768}>768px</option>
                <option value={1024}>1024px</option>
                <option value={1280}>1280px</option>
              </select>
              <select
                aria-label="Preview Zoom"
                value={zoom}
                onChange={(e) => setZoom(Number(e.target.value))}
                className="rounded-full border border-[#E8EAF0]/12 bg-[#080A0F] px-2 py-1 font-mono text-[11px] text-[#E8EAF0]/80"
              >
                <option value={75}>75%</option>
                <option value={90}>90%</option>
                <option value={100}>100%</option>
                <option value={115}>115%</option>
              </select>
              <button
                type="button"
                onClick={() => {
                  if (!qaOpen) {
                    setQaReport(runProjectQaAudit(spec));
                    setQaStale(false);
                  }
                  setQaOpen((q) => !q);
                }}
                className={cn(
                  "rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase",
                  qaOpen
                    ? "border-amber-400 bg-amber-500/20 text-amber-200"
                    : "border-[#E8EAF0]/15 bg-[#080A0F] text-[#E8EAF0]/80",
                )}
              >
                {qaOpen ? "Close QA" : "QA Audit"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setPresentationMode((p) => !p);
                  if (!presentationMode) setIsFullscreen(true);
                  else setIsFullscreen(false);
                }}
                className={cn(
                  "rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase",
                  presentationMode
                    ? "border-emerald-400 bg-emerald-500/20 text-emerald-300"
                    : "border-[#65D9E8]/35 bg-[#65D9E8]/10 text-[#65D9E8]",
                )}
              >
                {presentationMode ? "Exit Present" : "Present"}
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen((f) => !f)}
                className={cn(
                  "rounded-full border px-2.5 py-1 font-mono text-[11px] uppercase",
                  isFullscreen
                    ? "border-[#65D9E8] bg-[#65D9E8]/15 text-[#65D9E8]"
                    : "border-[#E8EAF0]/12 bg-[#080A0F] text-[#E8EAF0]/75",
                )}
              >
                {isFullscreen ? "Exit Full" : "Fullscreen"}
              </button>
            </div>

            {/* Actions: Undo/Redo, Save, Snapshot, Share, Export */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                disabled={history.length === 0}
                onClick={undo}
                className="rounded-full border border-[#E8EAF0]/12 px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]/80 disabled:opacity-35"
              >
                Undo
              </button>
              <button
                type="button"
                disabled={future.length === 0}
                onClick={redo}
                className="rounded-full border border-[#E8EAF0]/12 px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]/80 disabled:opacity-35"
              >
                Redo
              </button>
              <button
                type="button"
                onClick={saveToBrowser}
                className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-2.5 py-1 font-mono text-[11px] text-[#65D9E8]"
              >
                Save
              </button>
              <button
                type="button"
                onClick={createSnapshot}
                className="rounded-full border border-[#E8EAF0]/15 px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]/85"
              >
                Snapshot
              </button>
              <button
                type="button"
                onClick={copyShareLink}
                className="rounded-full border border-[#A477FF]/35 bg-[#A477FF]/10 px-2.5 py-1 font-mono text-[11px] text-[#A477FF]"
              >
                Share
              </button>
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(generateReactComponentCode(spec));
                    showNotice("Copied React TSX prototype code.");
                  } catch {
                    showNotice("Unable to copy code in this browser.");
                  }
                }}
                className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]"
              >
                Copy TSX
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile(`${slugName}-prototype.tsx`, generateReactComponentCode(spec), "text/plain")}
                className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]"
              >
                React TSX
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile(`${slugName}-prototype.html`, generateHtmlCssCode(spec), "text/html")}
                className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]"
              >
                HTML
              </button>
              <button
                type="button"
                onClick={() => downloadTextFile(`${slugName}-spec.json`, JSON.stringify(spec, null, 2), "application/json")}
                className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]"
              >
                JSON
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-[#E8EAF0]"
              >
                PDF
              </button>
              <button
                type="button"
                onClick={() => setShowLeftPanel((v) => !v)}
                className="rounded-full border border-[#E8EAF0]/12 px-2 py-1 font-mono text-[10px] text-[#E8EAF0]/60"
              >
                {showLeftPanel ? "Hide L" : "Show L"}
              </button>
              <button
                type="button"
                onClick={() => setShowRightPanel((v) => !v)}
                className="rounded-full border border-[#E8EAF0]/12 px-2 py-1 font-mono text-[10px] text-[#E8EAF0]/60"
              >
                {showRightPanel ? "Hide R" : "Show R"}
              </button>
            </div>
          </div>

          {qaOpen && qaReport && !presentationMode && (() => {
            const activeIssues = qaReport.issues.filter((i) => !ignoredIssueIds[i.id]);
            const filteredIssues = activeIssues.filter(
              (i) =>
                (qaCategoryFilter === "all" || i.category === qaCategoryFilter) &&
                (qaScreenFilter === "all" || i.screenId === qaScreenFilter),
            );
            const critCount = activeIssues.filter((i) => i.severity === "critical").length;
            const respCount = activeIssues.filter((i) => i.category === "responsive").length;
            const a11yCount = activeIssues.filter((i) => i.category === "accessibility").length;
            const interCount = activeIssues.filter((i) => i.category === "interaction").length;
            const consCount = activeIssues.filter((i) => i.category === "consistency").length;

            return (
              <div className="space-y-4 rounded-[22px] border border-amber-400/30 bg-[#171B26]/90 p-5 text-xs">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="font-mono text-[10px] text-amber-300 uppercase">
                      QA &amp; Design Testing Dashboard · Checked {qaReport.checkedAt}
                      {qaStale ? " (Outdated — edits made)" : ""}
                    </p>
                    <p className="mt-0.5 text-[#E8EAF0]/75">
                      Separates verified deterministic failures from advisory AI design suggestions.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setQaReport(runProjectQaAudit(spec));
                        setQaStale(false);
                        showNotice("Completed full project QA audit.");
                      }}
                      className="rounded-full bg-amber-500 px-3 py-1 font-mono text-[10px] font-semibold text-slate-950"
                    >
                      Run Project Audit
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const pageIssues = auditScreen(spec, activeScreen);
                        setQaReport((prev) => {
                          if (!prev) return runProjectQaAudit(spec);
                          const others = prev.issues.filter((i) => i.screenId !== activeScreen.id);
                          const crit = pageIssues.filter((i) => i.severity === "critical").length;
                          return {
                            ...prev,
                            checkedAt: new Date().toLocaleTimeString(),
                            issues: [...others, ...pageIssues],
                            pageReports: prev.pageReports.map((pr) =>
                              pr.screenId === activeScreen.id
                                ? {
                                    ...pr,
                                    issueCount: pageIssues.length,
                                    criticalCount: crit,
                                    status: crit > 0 ? "Critical" : pageIssues.length > 0 ? "Needs Attention" : "Pass",
                                  }
                                : pr,
                            ),
                          };
                        });
                        setQaStale(false);
                        showNotice(`Rechecked ${activeScreen.name}.`);
                      }}
                      className="rounded-full border border-amber-400/40 px-3 py-1 font-mono text-[10px] text-amber-200"
                    >
                      Recheck {activeScreen.name}
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        downloadTextFile(
                          `${slugName}-qa-report.md`,
                          exportQaReportMarkdown(spec, qaReport),
                          "text/markdown",
                        )
                      }
                      className="rounded-full border border-white/15 px-3 py-1 font-mono text-[10px] text-white"
                    >
                      Export QA (.md)
                    </button>
                  </div>
                </div>

                {/* Actual Counts Strip */}
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-9">
                  {[
                    { lbl: "Pages", val: qaReport.pagesChecked },
                    { lbl: "Detected", val: qaReport.issues.length },
                    { lbl: "Critical", val: critCount },
                    { lbl: "Responsive", val: respCount },
                    { lbl: "A11y", val: a11yCount },
                    { lbl: "Interact", val: interCount },
                    { lbl: "Consist", val: consCount },
                    { lbl: "Fixed", val: fixedIssueCount },
                    { lbl: "Remaining", val: activeIssues.length },
                  ].map((stat) => (
                    <div key={stat.lbl} className="rounded-xl border border-white/10 bg-[#080A0F]/80 p-2 text-center">
                      <p className="font-mono text-[9px] text-[#E8EAF0]/55 uppercase">{stat.lbl}</p>
                      <p className="mt-0.5 font-display text-base font-bold text-white">{stat.val}</p>
                    </div>
                  ))}
                </div>

                {/* Page-Level QA Reports */}
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => setQaScreenFilter("all")}
                    className={cn(
                      "rounded-full border px-2.5 py-1 font-mono text-[10px]",
                      qaScreenFilter === "all" ? "border-[#65D9E8] bg-[#65D9E8]/15 text-[#65D9E8]" : "border-white/10 text-[#E8EAF0]/70",
                    )}
                  >
                    All Pages
                  </button>
                  {qaReport.pageReports.map((pr) => (
                    <button
                      key={pr.screenId}
                      type="button"
                      onClick={() => {
                        setQaScreenFilter(pr.screenId);
                        setActiveScreenId(pr.screenId);
                      }}
                      className={cn(
                        "rounded-full border px-2.5 py-1 font-mono text-[10px]",
                        qaScreenFilter === pr.screenId
                          ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                          : "border-white/10 text-[#E8EAF0]/75",
                      )}
                    >
                      {pr.screenName}: {pr.status} ({pr.issueCount})
                    </button>
                  ))}
                </div>

                {/* Category Filters */}
                <div className="flex flex-wrap gap-1.5">
                  {(["all", "accessibility", "responsive", "interaction", "consistency", "design"] as const).map(
                    (cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setQaCategoryFilter(cat)}
                        className={cn(
                          "rounded-lg border px-2.5 py-1 font-mono text-[10px] uppercase",
                          qaCategoryFilter === cat
                            ? "border-[#A477FF] bg-[#A477FF]/20 text-white"
                            : "border-white/10 text-[#E8EAF0]/65",
                        )}
                      >
                        {cat}
                      </button>
                    ),
                  )}
                </div>

                {/* Issue List */}
                {filteredIssues.length === 0 ? (
                  <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3 text-emerald-300">
                    No issues in the current filter. All checked rules passed.
                  </p>
                ) : (
                  <div className="grid gap-2.5 md:grid-cols-2">
                    {filteredIssues.map((iss) => (
                      <div key={iss.id} className="space-y-1.5 rounded-xl border border-white/10 bg-[#080A0F]/80 p-3">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <span className="font-mono text-[10px] text-[#65D9E8] uppercase">
                            {iss.screenName} · {iss.category} · {iss.viewport}
                          </span>
                          <span
                            className={cn(
                              "rounded-full px-2 py-0.5 font-mono text-[9px] uppercase",
                              iss.severity === "critical"
                                ? "bg-rose-500/20 text-rose-300"
                                : iss.severity === "warning"
                                  ? "bg-amber-500/20 text-amber-300"
                                  : "bg-sky-500/20 text-sky-300",
                            )}
                          >
                            {iss.kind} · {iss.severity}
                          </span>
                        </div>
                        <p className="font-medium text-white">{iss.description}</p>
                        <p className="text-[#E8EAF0]/70">{iss.recommendation}</p>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {iss.applyFix && iss.fixLabel && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingProposal({
                                    title: `QA Fix: ${iss.fixLabel}`,
                                    rationale: iss.expectedResult,
                                    proposedSpec: iss.applyFix!(spec),
                                  })
                                }
                                className="rounded-full border border-[#65D9E8]/35 px-2.5 py-0.5 font-mono text-[10px] text-[#65D9E8]"
                              >
                                Preview Fix
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  const nextSpec = iss.applyFix!(spec);
                                  commitSpec(nextSpec);
                                  setFixedIssueCount((c) => c + 1);
                                  setQaReport(runProjectQaAudit(nextSpec));
                                  setQaStale(false);
                                  showNotice(`Applied fix: ${iss.fixLabel}`);
                                }}
                                className="rounded-full bg-[#555BFF] px-2.5 py-0.5 font-mono text-[10px] text-white"
                              >
                                Apply Fix
                              </button>
                            </>
                          )}
                          <button
                            type="button"
                            onClick={() => setIgnoredIssueIds((prev) => ({ ...prev, [iss.id]: true }))}
                            className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[10px] text-[#E8EAF0]/60"
                          >
                            Ignore
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}

          {presentationMode && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-400/35 bg-[#171B26] px-4 py-2.5 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-[10px] text-emerald-300 uppercase">Presentation Mode</span>
                <select
                  aria-label="Simulation App State"
                  value={appState}
                  onChange={(e) => setAppState(e.target.value as AppSimulationState)}
                  className="rounded-full border border-white/15 bg-[#080A0F] px-2.5 py-1 font-mono text-[11px] text-white"
                >
                  <option value="default">Default State</option>
                  <option value="logged-in">Logged-In Demo</option>
                  <option value="logged-out">Logged-Out Gate</option>
                  <option value="empty">Empty State</option>
                  <option value="loading">Loading State</option>
                  <option value="error">Error State</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setAppState("default");
                    setActiveScreenId(spec.screens[0]?.id ?? "");
                  }}
                  className="rounded-full border border-white/15 px-3 py-1 font-mono text-[11px] text-[#E8EAF0]"
                >
                  Reset Prototype
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setPresentationMode(false);
                    setIsFullscreen(false);
                  }}
                  className="rounded-full bg-emerald-500 px-3 py-1 font-mono text-[11px] font-semibold text-slate-950"
                >
                  Exit Presentation
                </button>
              </div>
            </div>
          )}

          <div
            className={cn(
              "grid gap-5",
              !presentationMode && showLeftPanel && showRightPanel
                ? "xl:grid-cols-[248px_1fr_284px]"
                : !presentationMode && showLeftPanel
                  ? "xl:grid-cols-[248px_1fr]"
                  : !presentationMode && showRightPanel
                    ? "xl:grid-cols-[1fr_284px]"
                    : "grid-cols-1",
            )}
          >
            {/* LEFT PANEL: Screens, Component Library, Design Directions, History, Quality Review */}
            {!presentationMode && showLeftPanel && (
              <aside className="space-y-4 rounded-[22px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-4">
                <div className="grid grid-cols-5 gap-1 rounded-xl bg-[#080A0F] p-1">
                  {(["screens", "components", "directions", "history", "analysis"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setLeftTab(tab)}
                      className={cn(
                        "rounded-lg py-1 font-mono text-[9px] uppercase",
                        leftTab === tab ? "bg-[#555BFF] text-white" : "text-[#E8EAF0]/60 hover:text-white",
                      )}
                    >
                      {tab === "components"
                        ? "Blocks"
                        : tab === "directions"
                          ? "Styles"
                          : tab === "analysis"
                            ? "Review"
                            : tab}
                    </button>
                  ))}
                </div>

                {leftTab === "screens" && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[11px] text-[#65D9E8] uppercase">
                        Screens ({spec.screens.length})
                      </p>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={loading}
                          onClick={() =>
                            void runModify(
                              `Refresh and enhance the "${activeScreen.name}" screen with richer interactive UI components while keeping other screens intact.`,
                            )
                          }
                          className="rounded-full border border-[#A477FF]/35 px-2 py-0.5 font-mono text-[10px] text-[#A477FF] disabled:opacity-40"
                        >
                          Regen
                        </button>
                        <button
                          type="button"
                          onClick={addCustomScreen}
                          className="rounded-full border border-[#E8EAF0]/15 px-2 py-0.5 font-mono text-[10px] text-white hover:border-[#65D9E8]"
                        >
                          + Add
                        </button>
                      </div>
                    </div>

                    <ul className="space-y-1.5">
                      {spec.screens.map((scr, idx) => (
                        <li key={scr.id} className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => {
                              setActiveScreenId(scr.id);
                              setSelectedBlockId(null);
                            }}
                            className={cn(
                              "flex-1 truncate rounded-xl border px-2.5 py-2 text-left text-xs font-medium",
                              scr.id === activeScreen.id
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-[#E8EAF0]/10 bg-[#080A0F]/65 text-[#E8EAF0]/75 hover:text-white",
                            )}
                          >
                            {scr.name}
                          </button>
                          <button
                            type="button"
                            aria-label={`Move ${scr.name} up`}
                            disabled={idx === 0}
                            onClick={() => moveScreen(scr.id, -1)}
                            className="rounded px-1 py-1 font-mono text-[10px] text-[#E8EAF0]/55 hover:text-white disabled:opacity-25"
                          >
                            ↑
                          </button>
                          <button
                            type="button"
                            aria-label={`Duplicate ${scr.name}`}
                            onClick={() => duplicateScreen(scr.id)}
                            className="rounded px-1 py-1 font-mono text-[10px] text-[#65D9E8]/75 hover:text-[#65D9E8]"
                          >
                            +
                          </button>
                          {spec.screens.length > 1 && (
                            <button
                              type="button"
                              aria-label={`Remove ${scr.name}`}
                              onClick={() => removeScreen(scr.id)}
                              className="rounded-lg px-1.5 py-1.5 text-xs text-[#E8EAF0]/45 hover:text-rose-400"
                            >
                              ×
                            </button>
                          )}
                        </li>
                      ))}
                    </ul>

                    <div className="space-y-2 border-t border-white/10 pt-3 text-xs">
                      <p className="font-mono text-[10px] text-[#E8EAF0]/55 uppercase">Active Page Settings</p>
                      <input
                        type="text"
                        aria-label="Page Name"
                        value={activeScreen.name}
                        onChange={(e) => updateActiveScreenMeta({ name: e.target.value })}
                        className="w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 text-xs text-white"
                      />
                      <input
                        type="text"
                        aria-label="Page Route"
                        value={activeScreen.route}
                        onChange={(e) => updateActiveScreenMeta({ route: e.target.value })}
                        className="w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 font-mono text-[11px] text-[#65D9E8]"
                      />
                    </div>
                  </div>
                )}

                {leftTab === "components" && (
                  <div className="space-y-3">
                    {activeScreen.blocks.length > 0 && (
                      <div className="space-y-1.5">
                        <p className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">
                          Screen Sections (Drag to Reorder)
                        </p>
                        <ul className="space-y-1">
                          {activeScreen.blocks.map((blk, idx) => (
                            <li
                              key={blk.id}
                              draggable
                              onDragStart={() => setDragBlockIdx(idx)}
                              onDragOver={(e) => e.preventDefault()}
                              onDrop={() => {
                                if (dragBlockIdx !== null) reorderBlocks(dragBlockIdx, idx);
                                setDragBlockIdx(null);
                              }}
                              onClick={() => {
                                setSelectedBlockId(blk.id);
                                setRightTab("block");
                              }}
                              className={cn(
                                "flex cursor-grab items-center justify-between gap-2 rounded-lg border px-2.5 py-1.5 text-[11px]",
                                selectedBlockId === blk.id
                                  ? "border-[#65D9E8] bg-[#65D9E8]/10 text-white"
                                  : "border-white/10 bg-[#080A0F]/65 text-[#E8EAF0]/75",
                              )}
                            >
                              <span className="truncate">{blk.title}</span>
                              <span className="font-mono text-[9px] text-[#E8EAF0]/45 uppercase">{blk.type}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <p className="font-mono text-[11px] text-[#65D9E8] uppercase">
                      Add to {activeScreen.name}
                    </p>
                    <div className="grid grid-cols-2 gap-1.5">
                      {APPROVED_COMPONENT_TYPES.map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => addBlockToActiveScreen(type)}
                          className="rounded-lg border border-[#E8EAF0]/12 bg-[#080A0F]/75 px-2.5 py-2 text-left font-mono text-[11px] text-[#E8EAF0]/85 hover:border-[#555BFF] hover:text-white"
                        >
                          + {type}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {leftTab === "directions" && (
                  <div className="space-y-2.5 text-xs">
                    <p className="font-mono text-[11px] text-[#65D9E8] uppercase">
                      Compare Design Directions
                    </p>
                    <div className="space-y-2">
                      {DESIGN_DIRECTIONS.map((dir) => (
                        <button
                          key={dir.id}
                          type="button"
                          onClick={() => {
                            setPendingProposal({
                              title: `Style Direction: ${dir.name}`,
                              rationale: dir.summary,
                              proposedSpec: applyDesignDirection(spec, dir.id),
                            });
                            setActiveDirection(dir.id);
                          }}
                          className={cn(
                            "w-full rounded-xl border p-2.5 text-left transition-colors",
                            activeDirection === dir.id
                              ? "border-[#555BFF] bg-[#555BFF]/15"
                              : "border-white/10 bg-[#080A0F]/70 hover:border-white/25",
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-semibold text-white">{dir.name}</span>
                            <span className="flex gap-1">
                              {dir.previewSwatches.map((hex) => (
                                <span
                                  key={hex}
                                  className="size-3 rounded-full border border-white/20"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </span>
                          </div>
                          <p className="mt-1 font-mono text-[10px] text-[#65D9E8]/85">{dir.tagline}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {leftTab === "history" && (
                  <div className="space-y-3 text-xs">
                    <div className="flex items-center justify-between">
                      <p className="font-mono text-[11px] text-[#65D9E8] uppercase">Snapshots</p>
                      <button
                        type="button"
                        onClick={createSnapshot}
                        className="rounded-full border border-[#E8EAF0]/15 px-2 py-0.5 font-mono text-[10px] text-white"
                      >
                        + Snap
                      </button>
                    </div>
                    {snapshots.length === 0 ? (
                      <p className="text-[#E8EAF0]/55">No snapshots yet. Click Snapshot in the toolbar to save a restore point.</p>
                    ) : (
                      <ul className="space-y-1.5">
                        {snapshots.map((snap) => (
                          <li
                            key={snap.id}
                            className="flex items-center justify-between gap-2 rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/70 p-2.5"
                          >
                            <div className="min-w-0">
                              <p className="truncate font-medium text-white">{snap.label}</p>
                              <p className="font-mono text-[10px] text-[#E8EAF0]/50">{snap.createdAt}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => {
                                commitSpec(snap.spec);
                                showNotice(`Restored snapshot from ${snap.createdAt}`);
                              }}
                              className="shrink-0 rounded-full border border-[#65D9E8]/35 px-2 py-0.5 font-mono text-[10px] text-[#65D9E8]"
                            >
                              Restore
                            </button>
                          </li>
                        ))}
                      </ul>
                    )}

                    {promptHistory.length > 0 && (
                      <div className="border-t border-white/10 pt-2.5">
                        <p className="font-mono text-[10px] text-[#E8EAF0]/55 uppercase">Recent Prompts</p>
                        <ul className="mt-1.5 space-y-1">
                          {promptHistory.map((p) => (
                            <li key={p}>
                              <button
                                type="button"
                                onClick={() => {
                                  setPrompt(p);
                                  setInputOpen(true);
                                }}
                                className="line-clamp-2 w-full rounded-lg border border-white/10 bg-[#080A0F]/60 p-2 text-left text-[11px] text-[#E8EAF0]/75 hover:text-white"
                              >
                                {p}
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}

                {leftTab === "analysis" && (() => {
                  const quality = evaluateDesignQuality(spec, activeScreen);
                  const directorPlan = buildCreativeDirectorPlan(spec);
                  return (
                    <div className="space-y-3 text-xs">
                      <div className="rounded-xl border border-white/10 bg-[#080A0F]/70 p-2.5">
                        <p className="font-mono text-[10px] text-[#65D9E8] uppercase">Design Critique</p>
                        <p className="mt-0.5 font-display text-sm font-bold text-white">{quality.overallLabel}</p>
                        {quality.strongAreas.length > 0 && (
                          <p className="mt-1 text-[11px] text-emerald-300/90">
                            ✓ {quality.strongAreas[0]}
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        {quality.suggestions.map((s) => (
                          <div key={s.id} className="rounded-xl border border-white/10 bg-[#080A0F]/60 p-2.5">
                            <div className="flex items-center justify-between">
                              <span className="font-mono text-[9px] text-[#A477FF] uppercase">{s.category}</span>
                              <span className="font-mono text-[9px] text-[#E8EAF0]/55 uppercase">{s.priority}</span>
                            </div>
                            <p className="mt-0.5 text-[11px] text-[#E8EAF0]/85">{s.message}</p>
                            <p className="mt-0.5 text-[10px] text-[#E8EAF0]/55">{s.rationale}</p>
                            {s.fixLabel && s.applyFix && (
                              <button
                                type="button"
                                onClick={() =>
                                  setPendingProposal({
                                    title: s.fixLabel!,
                                    rationale: s.rationale,
                                    proposedSpec: s.applyFix!(spec),
                                  })
                                }
                                className="mt-1.5 rounded-full border border-[#65D9E8]/35 px-2 py-0.5 font-mono text-[10px] text-[#65D9E8]"
                              >
                                Preview Fix: {s.fixLabel}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="space-y-1.5 border-t border-white/10 pt-2.5">
                        <p className="font-mono text-[10px] text-[#A477FF] uppercase">Creative Director Plan</p>
                        <p className="text-[11px] text-white font-semibold">{directorPlan.productType}</p>
                        <p className="text-[11px] text-[#E8EAF0]/75">Journey: {directorPlan.userJourney}</p>
                        <p className="text-[11px] text-[#E8EAF0]/65">{directorPlan.navigationStrategy}</p>
                      </div>
                    </div>
                  );
                })()}
              </aside>
            )}

            {/* CENTER PANEL: Live Interactive Responsive Preview & Side-by-Side Comparison */}
            <div className="min-w-0 space-y-4 rounded-[22px] border border-[#E8EAF0]/12 bg-[#080A0F]/75 p-4 sm:p-5">
              {pendingProposal && (
                <div className="rounded-2xl border border-[#65D9E8]/40 bg-[#171B26] p-3.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <p className="font-mono text-[10px] text-[#65D9E8] uppercase">
                        Previewing Proposed Design Change
                      </p>
                      <p className="font-semibold text-white">{pendingProposal.title}</p>
                      <p className="text-[11px] text-[#E8EAF0]/70">{pendingProposal.rationale}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          commitSpec(pendingProposal.proposedSpec);
                          setPendingProposal(null);
                          showNotice(`Applied: ${pendingProposal.title}`);
                        }}
                        className="rounded-full bg-[#555BFF] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-white"
                      >
                        Apply Proposed
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingProposal(null)}
                        className="rounded-full border border-white/15 px-3 py-1.5 font-mono text-[11px] text-[#E8EAF0]/80"
                      >
                        Keep Current
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {pendingProposal ? (
                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] text-[#E8EAF0]/55 uppercase">Current Design</p>
                    <ControlledPreviewRenderer
                      spec={spec}
                      activeScreen={activeScreen}
                      viewport="tablet"
                      zoom={90}
                      selectedBlockId={selectedBlockId}
                      onSelectScreen={(id) => setActiveScreenId(id)}
                      onSelectBlock={(id) => setSelectedBlockId(id)}
                    />
                  </div>
                  <div className="space-y-2">
                    <p className="font-mono text-[10px] text-[#65D9E8] uppercase">Proposed Design</p>
                    <ControlledPreviewRenderer
                      spec={pendingProposal.proposedSpec}
                      activeScreen={
                        pendingProposal.proposedSpec.screens.find((s) => s.id === activeScreen.id) ??
                        pendingProposal.proposedSpec.screens[0]
                      }
                      viewport="tablet"
                      zoom={90}
                      selectedBlockId={selectedBlockId}
                      onSelectScreen={(id) => setActiveScreenId(id)}
                      onSelectBlock={(id) => setSelectedBlockId(id)}
                    />
                  </div>
                </div>
              ) : (
                <ControlledPreviewRenderer
                  spec={spec}
                  activeScreen={activeScreen}
                  viewport={viewport}
                  customWidthPx={customWidthPx > 0 ? customWidthPx : undefined}
                  zoom={zoom}
                  appState={appState}
                  onResetAppState={() => setAppState("default")}
                  selectedBlockId={presentationMode ? null : selectedBlockId}
                  onSelectScreen={(id) => {
                    setActiveScreenId(id);
                    setSelectedBlockId(null);
                  }}
                  onSelectBlock={(id) => {
                    if (presentationMode) return;
                    setSelectedBlockId(id);
                    setRightTab("block");
                  }}
                  onInlineUpdateBlock={(blockId, patch) => {
                    const updatedScreens = spec.screens.map((scr) =>
                      scr.id === activeScreen.id
                        ? {
                            ...scr,
                            blocks: scr.blocks.map((b) => (b.id === blockId ? { ...b, ...patch } : b)),
                          }
                        : scr,
                    );
                    commitSpec({ ...spec, screens: updatedScreens });
                  }}
                />
              )}
            </div>

            {/* RIGHT PANEL: Theme Design System, Selected Block Editor, AI Modify & Business Handoff */}
            {!presentationMode && showRightPanel && (
              <aside className="space-y-4 rounded-[22px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-4">
                <div className="grid grid-cols-4 gap-1 rounded-xl bg-[#080A0F] p-1">
                  {(["theme", "block", "ai", "proto"] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setRightTab(tab)}
                      className={cn(
                        "rounded-lg py-1 font-mono text-[10px] uppercase",
                        rightTab === tab ? "bg-[#555BFF] text-white" : "text-[#E8EAF0]/60 hover:text-white",
                      )}
                    >
                      {tab === "ai" ? "AI" : tab}
                    </button>
                  ))}
                </div>

                {rightTab === "theme" && (
                  <div className="space-y-3.5 text-xs">
                    <div className="grid grid-cols-3 gap-2">
                      <label className="block">
                        <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Primary</span>
                        <input
                          type="color"
                          value={spec.theme.primaryColor}
                          onChange={(e) =>
                            commitSpec({ ...spec, theme: { ...spec.theme, primaryColor: e.target.value } })
                          }
                          className="mt-1 h-8 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Secondary</span>
                        <input
                          type="color"
                          value={spec.theme.secondaryColor}
                          onChange={(e) =>
                            commitSpec({ ...spec, theme: { ...spec.theme, secondaryColor: e.target.value } })
                          }
                          className="mt-1 h-8 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Canvas</span>
                        <input
                          type="color"
                          value={spec.theme.backgroundColor}
                          onChange={(e) =>
                            commitSpec({ ...spec, theme: { ...spec.theme, backgroundColor: e.target.value } })
                          }
                          className="mt-1 h-8 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Surface</span>
                        <input
                          type="color"
                          value={spec.theme.surfaceColor}
                          onChange={(e) =>
                            commitSpec({ ...spec, theme: { ...spec.theme, surfaceColor: e.target.value } })
                          }
                          className="mt-1 h-8 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Text</span>
                        <input
                          type="color"
                          value={spec.theme.textColor}
                          onChange={(e) =>
                            commitSpec({ ...spec, theme: { ...spec.theme, textColor: e.target.value } })
                          }
                          className="mt-1 h-8 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                        />
                      </label>
                      <label className="block">
                        <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Border</span>
                        <input
                          type="color"
                          value={spec.theme.borderColor}
                          onChange={(e) =>
                            commitSpec({ ...spec, theme: { ...spec.theme, borderColor: e.target.value } })
                          }
                          className="mt-1 h-8 w-full cursor-pointer rounded-lg border border-white/10 bg-transparent"
                        />
                      </label>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Quick Palettes</span>
                      <div className="mt-1 grid grid-cols-3 gap-1">
                        {COLOR_PALETTE_PRESETS.map((pal) => (
                          <button
                            key={pal.name}
                            type="button"
                            onClick={() =>
                              commitSpec({
                                ...spec,
                                theme: {
                                  ...spec.theme,
                                  primaryColor: pal.primary,
                                  secondaryColor: pal.secondary,
                                  accentColor: pal.accent,
                                },
                              })
                            }
                            className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-[#080A0F]/80 px-2 py-1 text-[10px] text-[#E8EAF0]/85 hover:border-white/30"
                          >
                            <span className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: pal.primary }} />
                            <span className="truncate">{pal.name}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-white/10 bg-[#080A0F]/60 px-3 py-2">
                      <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Theme Mode</span>
                      <button
                        type="button"
                        onClick={() => {
                          const nextMode: ThemeMode = spec.theme.mode === "dark" ? "light" : "dark";
                          commitSpec({
                            ...spec,
                            theme: {
                              ...spec.theme,
                              mode: nextMode,
                              ...getThemeDefaults(nextMode),
                            },
                          });
                        }}
                        className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-2.5 py-0.5 font-mono text-[10px] text-[#65D9E8] uppercase"
                      >
                        {spec.theme.mode}
                      </button>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Navigation</span>
                      <div className="mt-1 grid grid-cols-3 gap-1">
                        {(["topbar", "sidebar", "bottom-tabs"] as NavigationStyle[]).map((nav) => (
                          <button
                            key={nav}
                            type="button"
                            onClick={() =>
                              commitSpec({ ...spec, theme: { ...spec.theme, navigationStyle: nav } })
                            }
                            className={cn(
                              "rounded-lg border py-1 font-mono text-[10px] uppercase",
                              spec.theme.navigationStyle === nav
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-white/10 text-[#E8EAF0]/65",
                            )}
                          >
                            {nav === "bottom-tabs" ? "tabs" : nav}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Typography &amp; Radius</span>
                      <div className="mt-1 grid grid-cols-3 gap-1">
                        {(["sans", "serif", "mono"] as FontFamilyStyle[]).map((ff) => (
                          <button
                            key={ff}
                            type="button"
                            onClick={() => commitSpec({ ...spec, theme: { ...spec.theme, fontFamily: ff } })}
                            className={cn(
                              "rounded-lg border py-1 font-mono text-[10px] uppercase",
                              spec.theme.fontFamily === ff
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-white/10 text-[#E8EAF0]/65",
                            )}
                          >
                            {ff}
                          </button>
                        ))}
                      </div>
                      <div className="mt-1.5 grid grid-cols-3 gap-1">
                        {(["sharp", "rounded", "pill"] as BorderRadiusStyle[]).map((rad) => (
                          <button
                            key={rad}
                            type="button"
                            onClick={() => commitSpec({ ...spec, theme: { ...spec.theme, borderRadius: rad } })}
                            className={cn(
                              "rounded-lg border py-1 font-mono text-[10px] uppercase",
                              spec.theme.borderRadius === rad
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-white/10 text-[#E8EAF0]/65",
                            )}
                          >
                            {rad}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Spacing &amp; Buttons</span>
                      <div className="mt-1 grid grid-cols-3 gap-1">
                        {(["compact", "comfortable", "spacious"] as SpacingScale[]).map((sp) => (
                          <button
                            key={sp}
                            type="button"
                            onClick={() => commitSpec({ ...spec, theme: { ...spec.theme, spacing: sp } })}
                            className={cn(
                              "rounded-lg border py-1 font-mono text-[10px] uppercase",
                              spec.theme.spacing === sp
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-white/10 text-[#E8EAF0]/65",
                            )}
                          >
                            {sp === "compact" ? "Tight" : sp === "comfortable" ? "Normal" : "Airy"}
                          </button>
                        ))}
                      </div>
                      <div className="mt-1.5 grid grid-cols-3 gap-1">
                        {(["solid", "soft", "outline"] as ButtonVariant[]).map((bv) => (
                          <button
                            key={bv}
                            type="button"
                            onClick={() => commitSpec({ ...spec, theme: { ...spec.theme, buttonVariant: bv } })}
                            className={cn(
                              "rounded-lg border py-1 font-mono text-[10px] uppercase",
                              spec.theme.buttonVariant === bv
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-white/10 text-[#E8EAF0]/65",
                            )}
                          >
                            {bv}
                          </button>
                        ))}
                      </div>
                      <div className="mt-1.5 grid grid-cols-3 gap-1">
                        {(["compact", "standard", "large"] as FontSizeScale[]).map((fs) => (
                          <button
                            key={fs}
                            type="button"
                            onClick={() => commitSpec({ ...spec, theme: { ...spec.theme, fontSize: fs } })}
                            className={cn(
                              "rounded-lg border py-1 font-mono text-[10px] uppercase",
                              spec.theme.fontSize === fs
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-white/10 text-[#E8EAF0]/65",
                            )}
                          >
                            {fs}
                          </button>
                        ))}
                      </div>
                      <div className="mt-1.5 grid grid-cols-3 gap-1">
                        {(["none", "subtle", "elevated"] as ShadowStyle[]).map((sh) => (
                          <button
                            key={sh}
                            type="button"
                            onClick={() => commitSpec({ ...spec, theme: { ...spec.theme, shadowStyle: sh } })}
                            className={cn(
                              "rounded-lg border py-1 font-mono text-[10px] uppercase",
                              (spec.theme.shadowStyle ?? "subtle") === sh
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-white/10 text-[#E8EAF0]/65",
                            )}
                          >
                            {sh}
                          </button>
                        ))}
                      </div>
                      <div className="mt-1.5 grid grid-cols-3 gap-1">
                        {(["bordered", "elevated", "flat"] as CardVariant[]).map((cv) => (
                          <button
                            key={cv}
                            type="button"
                            onClick={() => commitSpec({ ...spec, theme: { ...spec.theme, cardVariant: cv } })}
                            className={cn(
                              "rounded-lg border py-1 font-mono text-[10px] uppercase",
                              (spec.theme.cardVariant ?? "bordered") === cv
                                ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                                : "border-white/10 text-[#E8EAF0]/65",
                            )}
                          >
                            {cv}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {rightTab === "block" && (
                  <div className="space-y-3 text-xs">
                    {!selectedBlock ? (
                      <p className="rounded-xl border border-white/10 bg-[#080A0F]/60 p-3 text-[#E8EAF0]/65">
                        Click any component inside the live preview (or double-click to edit its title inline).
                      </p>
                    ) : (
                      <>
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-[11px] text-[#65D9E8] uppercase">
                            Edit {selectedBlock.type}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={duplicateSelectedBlock}
                              className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px]"
                            >
                              Dup
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSelectedBlock(-1)}
                              className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px]"
                            >
                              ↑
                            </button>
                            <button
                              type="button"
                              onClick={() => moveSelectedBlock(1)}
                              className="rounded border border-white/15 px-2 py-0.5 font-mono text-[10px]"
                            >
                              ↓
                            </button>
                            <button
                              type="button"
                              onClick={deleteSelectedBlock}
                              className="rounded border border-rose-500/40 px-2 py-0.5 font-mono text-[10px] text-rose-300"
                            >
                              Del
                            </button>
                          </div>
                        </div>

                        <label className="block">
                          <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Title</span>
                          <input
                            type="text"
                            value={selectedBlock.title}
                            onChange={(e) => updateSelectedBlock({ title: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 text-xs text-white"
                          />
                        </label>

                        <label className="block">
                          <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Subtitle</span>
                          <input
                            type="text"
                            value={selectedBlock.subtitle ?? ""}
                            onChange={(e) => updateSelectedBlock({ subtitle: e.target.value })}
                            className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 text-xs text-white"
                          />
                        </label>

                        <div className="grid grid-cols-2 gap-2">
                          <label className="block">
                            <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">CTA Label</span>
                            <input
                              type="text"
                              value={selectedBlock.ctaLabel ?? ""}
                              onChange={(e) => updateSelectedBlock({ ctaLabel: e.target.value })}
                              className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 text-xs text-white"
                            />
                          </label>
                          <label className="block">
                            <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Width Span</span>
                            <select
                              value={selectedBlock.span ?? "full"}
                              onChange={(e) =>
                                updateSelectedBlock({ span: e.target.value === "half" ? "half" : "full" })
                              }
                              className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-2 py-1.5 text-xs text-white"
                            >
                              <option value="full">Full Width</option>
                              <option value="half">Half (2-Col)</option>
                            </select>
                          </label>
                        </div>

                        <div className="grid grid-cols-3 gap-2">
                          <label className="block">
                            <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Visibility</span>
                            <select
                              value={selectedBlock.visibility ?? "all"}
                              onChange={(e) =>
                                updateSelectedBlock({ visibility: e.target.value as ResponsiveVisibility })
                              }
                              className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-1.5 py-1.5 text-[11px] text-white"
                            >
                              <option value="all">All</option>
                              <option value="desktop-tablet">Desk/Tab</option>
                              <option value="mobile-only">Mobile</option>
                            </select>
                          </label>
                          <label className="block">
                            <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Align</span>
                            <select
                              value={selectedBlock.align ?? "left"}
                              onChange={(e) =>
                                updateSelectedBlock({ align: e.target.value as BlockAlignment })
                              }
                              className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-1.5 py-1.5 text-[11px] text-white"
                            >
                              <option value="left">Left</option>
                              <option value="center">Center</option>
                            </select>
                          </label>
                          <label className="block">
                            <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Padding</span>
                            <select
                              value={selectedBlock.padding ?? "md"}
                              onChange={(e) =>
                                updateSelectedBlock({ padding: e.target.value as "sm" | "md" | "lg" })
                              }
                              className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-1.5 py-1.5 text-[11px] text-white"
                            >
                              <option value="sm">Compact</option>
                              <option value="md">Normal</option>
                              <option value="lg">Large</option>
                            </select>
                          </label>
                        </div>

                        <label className="block">
                          <span className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">
                            Items (comma separated)
                          </span>
                          <input
                            type="text"
                            value={(selectedBlock.items ?? []).join(", ")}
                            onChange={(e) =>
                              updateSelectedBlock({
                                items: e.target.value
                                  .split(",")
                                  .map((s) => s.trim())
                                  .filter(Boolean),
                              })
                            }
                            className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 text-xs text-white"
                          />
                        </label>

                        <div className="border-t border-white/10 pt-2.5 space-y-2">
                          <span className="font-mono text-[10px] text-[#65D9E8] uppercase">
                            Visual Interaction Editor
                          </span>
                          <select
                            aria-label="Block Interaction Action"
                            value={selectedBlock.interaction?.action ?? (selectedBlock.targetScreenId ? "navigate" : "none")}
                            onChange={(e) =>
                              updateSelectedBlock({
                                interaction: {
                                  ...(selectedBlock.interaction ?? {}),
                                  action: e.target.value as InteractionAction,
                                  targetScreenId:
                                    selectedBlock.interaction?.targetScreenId ??
                                    selectedBlock.targetScreenId ??
                                    spec.screens[0]?.id,
                                },
                              })
                            }
                            className="w-full rounded-lg border border-white/12 bg-[#080A0F] px-2 py-1.5 text-xs text-white"
                          >
                            <option value="none">No Action</option>
                            <option value="navigate">Navigate to Page</option>
                            <option value="open-modal">Open Modal Dialog</option>
                            <option value="show-toast">Show Notification Toast</option>
                            <option value="submit-form">Submit Demo Form</option>
                            <option value="toggle-visibility">Toggle Visibility</option>
                          </select>

                          {(selectedBlock.interaction?.action === "navigate" ||
                            (!selectedBlock.interaction && selectedBlock.targetScreenId)) && (
                            <select
                              aria-label="Interaction Target Page"
                              value={selectedBlock.interaction?.targetScreenId ?? selectedBlock.targetScreenId ?? ""}
                              onChange={(e) =>
                                updateSelectedBlock({
                                  targetScreenId: e.target.value,
                                  interaction: { action: "navigate", targetScreenId: e.target.value },
                                })
                              }
                              className="w-full rounded-lg border border-white/12 bg-[#080A0F] px-2 py-1.5 text-xs text-white"
                            >
                              {spec.screens.map((s) => (
                                <option key={s.id} value={s.id}>
                                  Go to: {s.name}
                                </option>
                              ))}
                            </select>
                          )}

                          {(selectedBlock.interaction?.action === "show-toast" ||
                            selectedBlock.interaction?.action === "open-modal") && (
                            <input
                              type="text"
                              placeholder="Notification or Modal message..."
                              value={
                                selectedBlock.interaction.action === "open-modal"
                                  ? selectedBlock.interaction.modalBody ?? ""
                                  : selectedBlock.interaction.toastMessage ?? ""
                              }
                              onChange={(e) =>
                                updateSelectedBlock({
                                  interaction:
                                    selectedBlock.interaction?.action === "open-modal"
                                      ? {
                                          action: "open-modal",
                                          modalTitle: selectedBlock.ctaLabel || selectedBlock.title,
                                          modalBody: e.target.value,
                                        }
                                      : { action: "show-toast", toastMessage: e.target.value },
                                })
                              }
                              className="w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 text-xs text-white"
                            />
                          )}
                        </div>

                        <div className="border-t border-white/10 pt-2.5">
                          <span className="font-mono text-[10px] text-[#A477FF] uppercase">
                            Component Intelligence
                          </span>
                          <div className="mt-1.5 grid grid-cols-3 gap-1">
                            {(
                              [
                                { id: "redesign", label: "Redesign" },
                                { id: "simplify", label: "Simplify" },
                                { id: "match-system", label: "Match Sys" },
                              ] as Array<{ id: ComponentActionId; label: string }>
                            ).map((act) => (
                              <button
                                key={act.id}
                                type="button"
                                onClick={() => {
                                  const nextBlock = applyComponentIntelligence(selectedBlock, act.id);
                                  const nextSpec: UiProjectSpec = {
                                    ...spec,
                                    screens: spec.screens.map((scr) =>
                                      scr.id === activeScreen.id
                                        ? {
                                            ...scr,
                                            blocks: scr.blocks.map((b) =>
                                              b.id === selectedBlock.id ? nextBlock : b,
                                            ),
                                          }
                                        : scr,
                                    ),
                                  };
                                  setPendingProposal({
                                    title: `${act.label}: ${selectedBlock.title}`,
                                    rationale: `Applies component-level ${act.label.toLowerCase()} while preserving surrounding screens.`,
                                    proposedSpec: nextSpec,
                                  });
                                }}
                                className="rounded-lg border border-[#A477FF]/35 bg-[#A477FF]/10 py-1 font-mono text-[10px] text-white hover:bg-[#A477FF]/20"
                              >
                                {act.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                )}

                {rightTab === "ai" && (
                  <div className="space-y-3 text-xs">
                    <form onSubmit={handleModify} className="space-y-2.5">
                      <label htmlFor="uig-modify" className="block font-mono text-[10px] text-[#A477FF] uppercase">
                        Creative Director Assistant
                      </label>
                      <textarea
                        id="uig-modify"
                        rows={3}
                        value={modifyPrompt}
                        onChange={(e) => setModifyPrompt(e.target.value)}
                        placeholder="e.g. Add an analytics section, switch to light mode, or make it minimal..."
                        className="w-full rounded-xl border border-[#E8EAF0]/12 bg-[#080A0F] p-2.5 text-xs text-white focus:border-[#555BFF] focus:outline-none"
                      />
                      <button
                        type="submit"
                        disabled={loading || !modifyPrompt.trim()}
                        className="w-full rounded-full border border-[#A477FF]/40 bg-[#A477FF]/15 py-2 font-mono text-xs text-white hover:bg-[#A477FF]/25 disabled:opacity-40"
                      >
                        {loading ? "Applying..." : "Apply Natural-Language Edit"}
                      </button>
                    </form>

                    <div className="border-t border-white/10 pt-2.5">
                      <p className="font-mono text-[10px] text-[#65D9E8] uppercase">
                        One-Click Improvements (Preview First)
                      </p>
                      <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                        {ONE_CLICK_IMPROVEMENTS.map((imp) => (
                          <button
                            key={imp.id}
                            type="button"
                            onClick={() =>
                              setPendingProposal({
                                title: imp.label,
                                rationale: imp.rationale,
                                proposedSpec: applyOneClickImprovement(spec, activeScreen.id, imp.id),
                              })
                            }
                            className="rounded-lg border border-white/10 bg-[#080A0F]/80 px-2 py-1.5 text-left font-mono text-[10px] text-[#E8EAF0]/80 hover:border-[#65D9E8] hover:text-white"
                          >
                            {imp.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {rightTab === "proto" && (() => {
                  const auditIssues = runInteractionAudit(spec);
                  return (
                    <div className="space-y-3 text-xs">
                      <div>
                        <label className="block font-mono text-[10px] text-[#65D9E8] uppercase">
                          Application State Simulator
                        </label>
                        <select
                          value={appState}
                          onChange={(e) => setAppState(e.target.value as AppSimulationState)}
                          className="mt-1 w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 text-xs text-white"
                        >
                          <option value="default">Default (Sample Data)</option>
                          <option value="logged-in">Logged-In Demo</option>
                          <option value="logged-out">Logged-Out Gate</option>
                          <option value="empty">Empty State</option>
                          <option value="loading">Loading Skeleton</option>
                          <option value="error">Error State</option>
                        </select>
                      </div>

                      <div className="space-y-1.5 border-t border-white/10 pt-2.5">
                        <p className="font-mono text-[10px] text-[#A477FF] uppercase">AI Prototype Assistant</p>
                        <input
                          type="text"
                          value={interactionCmd}
                          onChange={(e) => setInteractionCmd(e.target.value)}
                          placeholder='e.g. "Make this button open a modal"'
                          className="w-full rounded-lg border border-white/12 bg-[#080A0F] px-2.5 py-1.5 text-xs text-white"
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (!interactionCmd.trim()) return;
                            const res = applyInteractionInstruction(spec, selectedBlockId, interactionCmd);
                            commitSpec(res.spec);
                            setInteractionCmd("");
                            showNotice(res.summary);
                          }}
                          className="w-full rounded-full border border-[#A477FF]/40 bg-[#A477FF]/15 py-1.5 font-mono text-[11px] text-white"
                        >
                          Apply Interaction Edit
                        </button>
                      </div>

                      <div className="space-y-2 border-t border-white/10 pt-2.5">
                        <p className="font-mono text-[10px] text-[#65D9E8] uppercase">
                          Workflow &amp; User Journey Simulator
                        </p>
                        <div className="flex gap-1.5">
                          <input
                            type="text"
                            value={workflowPrompt}
                            onChange={(e) => setWorkflowPrompt(e.target.value)}
                            placeholder="e.g. Signup flow to dashboard"
                            className="min-w-0 flex-1 rounded-lg border border-white/12 bg-[#080A0F] px-2 py-1 text-xs text-white"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              const steps = buildWorkflowFromPrompt(spec, workflowPrompt || spec.description);
                              setWorkflowSteps(steps);
                              setActiveStepIdx(0);
                              if (steps[0]) setActiveScreenId(steps[0].screenId);
                            }}
                            className="rounded-lg bg-[#555BFF] px-2.5 py-1 font-mono text-[10px] text-white"
                          >
                            Plan
                          </button>
                        </div>

                        {workflowSteps.length > 0 && (
                          <div className="space-y-1.5 rounded-xl border border-white/10 bg-[#080A0F]/70 p-2.5">
                            {workflowSteps.map((st, idx) => (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() => {
                                  setActiveStepIdx(idx);
                                  setActiveScreenId(st.screenId);
                                }}
                                className={cn(
                                  "w-full rounded-lg border p-1.5 text-left text-[11px]",
                                  idx === activeStepIdx
                                    ? "border-[#65D9E8] bg-[#65D9E8]/10 text-white"
                                    : "border-white/10 text-[#E8EAF0]/70",
                                )}
                              >
                                <span className="font-mono text-[10px] text-[#65D9E8]">
                                  {idx + 1}. {st.screenName}
                                </span>
                                <p>{st.actionLabel}</p>
                              </button>
                            ))}
                            <div className="flex gap-1.5 pt-1">
                              <button
                                type="button"
                                onClick={() => {
                                  const nextIdx = (activeStepIdx + 1) % workflowSteps.length;
                                  setActiveStepIdx(nextIdx);
                                  setActiveScreenId(workflowSteps[nextIdx].screenId);
                                }}
                                className="flex-1 rounded-full border border-[#65D9E8]/35 py-1 font-mono text-[10px] text-[#65D9E8]"
                              >
                                Next Step →
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveStepIdx(0);
                                  if (workflowSteps[0]) setActiveScreenId(workflowSteps[0].screenId);
                                }}
                                className="rounded-full border border-white/15 px-2.5 py-1 font-mono text-[10px]"
                              >
                                Restart
                              </button>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="space-y-1 border-t border-white/10 pt-2.5">
                        <p className="font-mono text-[10px] text-[#E8EAF0]/60 uppercase">Interaction Audit</p>
                        {auditIssues.map((iss) => (
                          <p
                            key={iss.id}
                            className={cn(
                              "rounded-lg border px-2 py-1.5 text-[11px]",
                              iss.severity === "ok"
                                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                                : "border-amber-500/30 bg-amber-500/10 text-amber-200",
                            )}
                          >
                            {iss.screenName}: {iss.message}
                          </p>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {/* GR Studio Business Handoff */}
                <div className="space-y-2 border-t border-[#E8EAF0]/10 pt-3">
                  <Link
                    href={contactHref}
                    className="sheen flex min-h-9 w-full items-center justify-center gap-1.5 rounded-full bg-[#555BFF] px-4 py-2 text-xs font-medium text-white hover:bg-[#6469ff]"
                  >
                    <span>Request Quotation</span>
                    <Icon name="arrow-right" size={14} />
                  </Link>
                  <div className="grid grid-cols-2 gap-1.5">
                    <Link
                      href="/project-estimator"
                      className="flex min-h-8 items-center justify-center rounded-full border border-[#E8EAF0]/15 bg-white/[0.04] px-2.5 font-mono text-[10px] text-[#E8EAF0]"
                    >
                      Scope Planner
                    </Link>
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-8 items-center justify-center gap-1 rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-2.5 font-mono text-[10px] text-[#65D9E8]"
                    >
                      <span>WhatsApp</span>
                      <Icon name="arrow-up-right" size={11} />
                    </a>
                  </div>
                </div>
              </aside>
            )}
          </div>

          {/* Client Conversion & Project Order Banner */}
          {!presentationMode && (
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-[22px] border border-[#555BFF]/30 bg-gradient-to-r from-[#171B26] via-[#171B26] to-[#555BFF]/15 p-5">
              <div className="space-y-1">
                <p className="font-mono text-[10px] tracking-[0.14em] text-[#65D9E8] uppercase">
                  Ready to Build {spec.projectName}?
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  Turn This {spec.screens.length}-Screen {spec.platform} Prototype Into a Production Product
                </h3>
                <p className="text-xs text-[#E8EAF0]/75">
                  {spec.analysis.category} · Est. Delivery:{" "}
                  {spec.screens.length <= 4 ? "2–4 Weeks" : "4–7 Weeks"} · Includes UI/UX, Backend, Auth &amp; Deployment
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={contactHref}
                  className="sheen inline-flex min-h-10 items-center gap-2 rounded-full bg-[#555BFF] px-5 py-2 text-xs font-semibold text-white shadow-[0_0_20px_rgba(85,91,255,0.4)] hover:bg-[#6469ff]"
                >
                  <span>Order This Project</span>
                  <Icon name="arrow-right" size={14} />
                </Link>
                <Link
                  href="/project-estimator"
                  className="inline-flex min-h-10 items-center rounded-full border border-[#E8EAF0]/20 bg-[#080A0F]/70 px-4 py-2 font-mono text-xs text-white hover:border-[#65D9E8]"
                >
                  Estimate Budget
                </Link>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-[#65D9E8]/40 bg-[#65D9E8]/10 px-4 py-2 font-mono text-xs text-[#65D9E8]"
                >
                  <span>WhatsApp Us</span>
                  <Icon name="arrow-up-right" size={12} />
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Saved Concepts History */}
      {savedProjects.length > 0 && (
        <div className="rounded-[22px] border border-[#E8EAF0]/12 bg-[#171B26]/75 p-5">
          <p className="font-mono text-xs text-[#65D9E8] uppercase">Saved Concepts (Local Browser Session)</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {savedProjects.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-2 rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3"
              >
                <button
                  type="button"
                  onClick={() => {
                    const fallback = buildRuleBasedUiSpec({ prompt: item.description || "Saved project" });
                    const safe = sanitizeSpec(item, fallback);
                    setSpec(safe);
                    setActiveScreenId(safe.screens[0]?.id ?? "");
                    setInputOpen(false);
                    setHasUnsaved(false);
                  }}
                  className="min-w-0 text-left"
                >
                  <p className="truncate font-display text-sm font-bold text-white">{item.projectName}</p>
                  <p className="truncate font-mono text-[11px] text-[#E8EAF0]/55">
                    {item.screens.length} screens · {item.platform}
                  </p>
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${item.projectName}`}
                  onClick={() => {
                    const next = savedProjects.filter((p) => p.id !== item.id);
                    setSavedProjects(next);
                    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
                  }}
                  className="rounded-lg px-2 py-1 text-xs text-[#E8EAF0]/45 hover:text-rose-400"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
