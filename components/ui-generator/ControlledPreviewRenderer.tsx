"use client";

import { memo, useState } from "react";
import type { UiBlock, UiProjectSpec, UiScreen } from "@/lib/uiGeneratorSchema";
import type { AppSimulationState } from "@/lib/uiPrototypingEngine";
import { cn } from "@/lib/utils";

export type PreviewViewport = "desktop" | "tablet" | "mobile";

type ControlledPreviewRendererProps = {
  spec: UiProjectSpec;
  activeScreen: UiScreen;
  viewport: PreviewViewport;
  customWidthPx?: number;
  zoom?: number;
  appState?: AppSimulationState;
  onResetAppState?: () => void;
  selectedBlockId: string | null;
  onSelectScreen: (screenId: string) => void;
  onSelectBlock: (blockId: string) => void;
  onInlineUpdateBlock?: (blockId: string, patch: Partial<UiBlock>) => void;
};

export const ControlledPreviewRenderer = memo(function ControlledPreviewRenderer({
  spec,
  activeScreen,
  viewport,
  customWidthPx,
  zoom = 100,
  appState = "default",
  onResetAppState,
  selectedBlockId,
  onSelectScreen,
  onSelectBlock,
  onInlineUpdateBlock,
}: ControlledPreviewRendererProps) {
  const [modalBlock, setModalBlock] = useState<UiBlock | null>(null);
  const [hiddenBlockIds, setHiddenBlockIds] = useState<Record<string, boolean>>({});
  const [searchValue, setSearchValue] = useState("");
  const [activeTabByBlock, setActiveTabByBlock] = useState<Record<string, number>>({});
  const [dropdownByBlock, setDropdownByBlock] = useState<Record<string, string>>({});
  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState<Record<string, string>>({});
  const [extraRowsByBlock, setExtraRowsByBlock] = useState<Record<string, string[][]>>({});
  const [editingTitleId, setEditingTitleId] = useState<string | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState("");

  const { theme } = spec;
  const isLight = theme.mode === "light";

  const radiusClass =
    theme.borderRadius === "sharp"
      ? "rounded-sm"
      : theme.borderRadius === "pill"
        ? "rounded-3xl"
        : "rounded-xl";

  const btnRadiusClass =
    theme.borderRadius === "sharp"
      ? "rounded-sm"
      : theme.borderRadius === "pill"
        ? "rounded-full"
        : "rounded-lg";

  const textScaleClass =
    theme.fontSize === "compact"
      ? "text-xs"
      : theme.fontSize === "large"
        ? "text-base"
        : "text-sm";

  const fontFamilyClass =
    theme.fontFamily === "mono"
      ? "font-mono"
      : theme.fontFamily === "serif"
        ? "font-serif"
        : "font-sans";

  const spacingClass =
    theme.spacing === "compact"
      ? "gap-2.5 p-3"
      : theme.spacing === "spacious"
        ? "gap-5 p-6"
        : "gap-3.5 p-4";

  const shadowClass =
    theme.shadowStyle === "none"
      ? "shadow-none"
      : theme.shadowStyle === "elevated"
        ? "shadow-lg"
        : "shadow-sm";

  const frameWidth =
    customWidthPx && customWidthPx > 0
      ? ""
      : viewport === "mobile"
        ? "max-w-[375px]"
        : viewport === "tablet"
          ? "max-w-[720px]"
          : "w-full";

  const surfaceStyle = {
    backgroundColor: theme.surfaceColor,
    borderColor: theme.borderColor,
    color: theme.textColor,
  };

  const mutedClass = isLight ? "text-slate-500" : "text-[#E8EAF0]/65";

  function getButtonStyle() {
    if (theme.buttonVariant === "outline") {
      return {
        border: `1.5px solid ${theme.primaryColor}`,
        color: theme.primaryColor,
        backgroundColor: "transparent",
      };
    }
    if (theme.buttonVariant === "soft") {
      return {
        backgroundColor: `${theme.primaryColor}22`,
        color: theme.primaryColor,
      };
    }
    return {
      backgroundColor: theme.primaryColor,
      color: "#FFFFFF",
    };
  }

  function triggerToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  }

  function handleCta(block: UiBlock) {
    const inter = block.interaction;
    if (inter && inter.action !== "none") {
      if (inter.action === "navigate" && inter.targetScreenId && spec.screens.some((s) => s.id === inter.targetScreenId)) {
        onSelectScreen(inter.targetScreenId);
        return;
      }
      if (inter.action === "open-modal") {
        setModalBlock({
          ...block,
          title: inter.modalTitle || block.ctaLabel || block.title,
          subtitle: inter.modalBody || block.subtitle || "Interactive prototype modal.",
        });
        return;
      }
      if (inter.action === "show-toast" || inter.action === "submit-form") {
        triggerToast(inter.toastMessage || `Completed "${block.ctaLabel || block.title}" (Demo)`);
        return;
      }
      if (inter.action === "toggle-visibility") {
        setHiddenBlockIds((prev) => ({ ...prev, [block.id]: !prev[block.id] }));
        return;
      }
    }

    if (block.targetScreenId && spec.screens.some((s) => s.id === block.targetScreenId)) {
      onSelectScreen(block.targetScreenId);
      return;
    }
    if (block.type === "Modal") {
      setModalBlock(block);
      return;
    }
    triggerToast(`Demo action: "${block.ctaLabel || block.title}"`);
  }

  const gridColsClass = viewport === "mobile" ? "grid-cols-1" : "grid-cols-1 md:grid-cols-2";

  return (
    <div className="flex flex-col items-center overflow-x-auto py-1">
      <div
        className={cn(
          "w-full overflow-hidden border shadow-2xl transition-all duration-300",
          frameWidth,
          radiusClass,
          textScaleClass,
          fontFamilyClass,
        )}
        style={{
          backgroundColor: theme.backgroundColor,
          borderColor: theme.borderColor,
          color: theme.textColor,
          maxWidth: customWidthPx && customWidthPx > 0 ? `${customWidthPx}px` : undefined,
          transform: zoom !== 100 ? `scale(${zoom / 100})` : undefined,
          transformOrigin: "top center",
        }}
      >
        {/* Top Bar (Always shown on topbar mode, or on mobile when sidebar collapses) */}
        {(theme.navigationStyle === "topbar" || (theme.navigationStyle === "sidebar" && viewport === "mobile")) && (
          <header
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
            style={{ backgroundColor: theme.surfaceColor, borderColor: theme.borderColor }}
          >
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full" style={{ backgroundColor: theme.primaryColor }} />
              <span className="font-display font-bold tracking-tight">{spec.projectName}</span>
            </div>

            {viewport === "mobile" ? (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((o) => !o)}
                className={cn("border px-2.5 py-1 text-[11px] font-medium", btnRadiusClass)}
                style={{ borderColor: theme.borderColor }}
              >
                {mobileMenuOpen ? "Close" : "Menu"}
              </button>
            ) : (
              <nav aria-label="Preview navigation" className="flex flex-wrap gap-1">
                {spec.screens.slice(0, 6).map((scr) => (
                  <button
                    key={scr.id}
                    type="button"
                    onClick={() => onSelectScreen(scr.id)}
                    className={cn("px-2.5 py-1 text-xs font-medium transition-colors", btnRadiusClass)}
                    style={
                      scr.id === activeScreen.id
                        ? { backgroundColor: theme.primaryColor, color: "#FFFFFF" }
                        : { color: theme.textColor, opacity: 0.78 }
                    }
                  >
                    {scr.name}
                  </button>
                ))}
              </nav>
            )}
          </header>
        )}

        {/* Mobile Drawer Menu */}
        {viewport === "mobile" && mobileMenuOpen && (
          <div
            className="border-b p-2.5"
            style={{ backgroundColor: theme.surfaceColor, borderColor: theme.borderColor }}
          >
            <div className="grid grid-cols-2 gap-1.5">
              {spec.screens.map((scr) => (
                <button
                  key={scr.id}
                  type="button"
                  onClick={() => {
                    onSelectScreen(scr.id);
                    setMobileMenuOpen(false);
                  }}
                  className={cn("px-2.5 py-1.5 text-left text-xs font-medium", btnRadiusClass)}
                  style={
                    scr.id === activeScreen.id
                      ? { backgroundColor: theme.primaryColor, color: "#FFFFFF" }
                      : { border: `1px solid ${theme.borderColor}` }
                  }
                >
                  {scr.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <div
          className={cn(
            "flex min-h-[460px]",
            theme.navigationStyle === "sidebar" && viewport !== "mobile" ? "flex-row" : "flex-col",
          )}
        >
          {/* Collapsible Sidebar Navigation (Desktop & Tablet) */}
          {theme.navigationStyle === "sidebar" && viewport !== "mobile" && (
            <aside
              className={cn(
                "shrink-0 border-r p-3 transition-all",
                sidebarCollapsed ? "w-14" : "w-44",
              )}
              style={{ backgroundColor: theme.surfaceColor, borderColor: theme.borderColor }}
            >
              <div className="mb-4 flex items-center justify-between gap-1 px-1">
                {!sidebarCollapsed && (
                  <p className="truncate font-display text-sm font-bold" style={{ color: theme.primaryColor }}>
                    {spec.projectName}
                  </p>
                )}
                <button
                  type="button"
                  aria-label="Toggle sidebar"
                  onClick={() => setSidebarCollapsed((c) => !c)}
                  className="rounded border px-1.5 py-0.5 text-[10px] opacity-75 hover:opacity-100"
                  style={{ borderColor: theme.borderColor }}
                >
                  {sidebarCollapsed ? "»" : "«"}
                </button>
              </div>
              <ul className="space-y-1">
                {spec.screens.map((scr) => (
                  <li key={scr.id}>
                    <button
                      type="button"
                      title={scr.name}
                      onClick={() => onSelectScreen(scr.id)}
                      className={cn(
                        "flex w-full items-center gap-2 px-2.5 py-1.5 text-left text-xs font-medium transition-colors",
                        btnRadiusClass,
                      )}
                      style={
                        scr.id === activeScreen.id
                          ? { backgroundColor: theme.primaryColor, color: "#FFFFFF" }
                          : { color: theme.textColor, opacity: 0.8 }
                      }
                    >
                      <span className="inline-block size-1.5 shrink-0 rounded-full bg-current opacity-70" />
                      {!sidebarCollapsed && <span className="truncate">{scr.name}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {/* Main Screen Canvas */}
          <div className="@container min-w-0 flex-1 space-y-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b pb-3" style={{ borderColor: theme.borderColor }}>
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {spec.screens[0] && spec.screens[0].id !== activeScreen.id && (
                    <button
                      type="button"
                      onClick={() => onSelectScreen(spec.screens[0].id)}
                      className={cn("font-mono text-[10px] underline-offset-2 hover:underline", mutedClass)}
                    >
                      {spec.screens[0].name} /
                    </button>
                  )}
                  <span className={cn("font-mono text-[10px] uppercase", mutedClass)}>{activeScreen.route}</span>
                  <span
                    className="rounded-full px-2 py-0.5 font-mono text-[9px] uppercase"
                    style={{ backgroundColor: `${theme.secondaryColor}22`, color: theme.secondaryColor }}
                  >
                    Interactive Demo
                  </span>
                </div>
                <h4 className="font-display text-lg font-bold">{activeScreen.name}</h4>
              </div>
              {toast && (
                <span
                  className="rounded-full px-3 py-1 text-[11px] font-medium text-white shadow-sm"
                  style={{ backgroundColor: theme.secondaryColor }}
                >
                  {toast}
                </span>
              )}
            </div>

            {appState === "loading" ? (
              <div className="space-y-3">
                <div className={cn("h-24 animate-pulse border", radiusClass)} style={surfaceStyle} />
                <div className={cn("h-36 animate-pulse border", radiusClass)} style={surfaceStyle} />
              </div>
            ) : appState === "error" ? (
              <div className={cn("border border-rose-500/40 bg-rose-500/10 p-6 text-center", radiusClass)}>
                <p className="font-semibold text-rose-300">Simulated Network / API Error State</p>
                <p className="mt-1 text-xs opacity-75">Testing how this screen handles transient failures.</p>
                {onResetAppState && (
                  <button
                    type="button"
                    onClick={onResetAppState}
                    className={cn("mt-3 px-4 py-1.5 text-xs font-semibold", btnRadiusClass)}
                    style={getButtonStyle()}
                  >
                    Retry Simulation
                  </button>
                )}
              </div>
            ) : appState === "empty" ? (
              <div className={cn("border border-dashed p-8 text-center", radiusClass)} style={surfaceStyle}>
                <p className="font-semibold">Empty State Simulation</p>
                <p className={cn("mt-1 text-xs", mutedClass)}>
                  No records exist yet in {activeScreen.name}. Switch back to Default or Logged-In Demo to view sample data.
                </p>
              </div>
            ) : appState === "logged-out" ? (
              <div className={cn("border p-6 text-center", radiusClass)} style={surfaceStyle}>
                <p className="font-semibold">Logged-Out Demo Gate</p>
                <p className={cn("mt-1 text-xs", mutedClass)}>
                  Simulating an unauthenticated visitor viewing {activeScreen.name}.
                </p>
                {onResetAppState && (
                  <button
                    type="button"
                    onClick={onResetAppState}
                    className={cn("mt-3 px-4 py-1.5 text-xs font-semibold", btnRadiusClass)}
                    style={getButtonStyle()}
                  >
                    Sign In (Demo)
                  </button>
                )}
              </div>
            ) : activeScreen.blocks.length === 0 ? (
              <div className={cn("border border-dashed p-8 text-center", radiusClass)} style={surfaceStyle}>
                <p className={mutedClass}>No components on this screen yet. Add one from the Component Library.</p>
              </div>
            ) : (
              <div className={cn("grid", gridColsClass, theme.spacing === "compact" ? "gap-2.5" : theme.spacing === "spacious" ? "gap-5" : "gap-3.5")}>
                {activeScreen.blocks
                  .filter((block) => {
                    if (hiddenBlockIds[block.id]) return false;
                    if (block.visibility === "mobile-only" && viewport !== "mobile") return false;
                    if (block.visibility === "desktop-tablet" && viewport === "mobile") return false;
                    return true;
                  })
                  .map((block) => {
                  const isSelected = selectedBlockId === block.id;
                  const colSpanClass = block.span === "half" && viewport !== "mobile" ? "md:col-span-1" : "md:col-span-2";
                  const padClass =
                    block.padding === "sm" ? "p-2.5" : block.padding === "lg" ? "p-6" : "";
                  const alignClass = block.align === "center" ? "text-center" : "text-left";
                  const cardStyle =
                    theme.cardVariant === "flat"
                      ? { backgroundColor: theme.backgroundColor, borderColor: "transparent", color: theme.textColor }
                      : surfaceStyle;

                  return (
                    <div
                      key={block.id}
                      onClick={() => onSelectBlock(block.id)}
                      onDoubleClick={() => {
                        if (onInlineUpdateBlock) setEditingTitleId(block.id);
                      }}
                      style={{
                        ...cardStyle,
                        outline: isSelected ? `2px solid ${theme.secondaryColor}` : undefined,
                      }}
                      className={cn(
                        "group relative cursor-pointer border transition-all hover:shadow-md",
                        radiusClass,
                        spacingClass,
                        shadowClass,
                        padClass,
                        alignClass,
                        colSpanClass,
                      )}
                    >
                      {isSelected && (
                        <span
                          className="absolute -top-2.5 right-3 rounded-full px-2 py-0.5 font-mono text-[9px] font-semibold text-white uppercase shadow"
                          style={{ backgroundColor: theme.secondaryColor }}
                        >
                          {block.type}
                        </span>
                      )}

                      {editingTitleId === block.id && onInlineUpdateBlock && (
                        <div className="mb-2 flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                          <input
                            type="text"
                            autoFocus
                            value={block.title}
                            onChange={(e) => onInlineUpdateBlock(block.id, { title: e.target.value })}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === "Escape") setEditingTitleId(null);
                            }}
                            onBlur={() => setEditingTitleId(null)}
                            className="w-full rounded border px-2 py-1 text-xs"
                            style={{ borderColor: theme.secondaryColor, backgroundColor: theme.backgroundColor }}
                          />
                        </div>
                      )}

                      {/* 1. StatsCard */}
                      {block.type === "StatsCard" && (
                        <div>
                          <p className="mb-3 font-semibold">{block.title}</p>
                          <div className={cn("grid gap-2.5", viewport === "mobile" ? "grid-cols-2" : "grid-cols-2 @lg:grid-cols-4")}>
                            {(block.metrics ?? [
                              { label: "Active Users", value: "2,480", delta: "+12%" },
                              { label: "Revenue", value: "$18.4k", delta: "+8.2%" },
                            ]).map((m) => (
                              <div
                                key={m.label}
                                className={cn("min-w-0 overflow-hidden border p-3", radiusClass)}
                                style={{ borderColor: theme.borderColor, backgroundColor: theme.backgroundColor }}
                              >
                                <p className={cn("truncate text-[11px]", mutedClass)}>{m.label}</p>
                                <p className="mt-1 truncate font-display text-base font-bold tabular-nums @lg:text-lg">{m.value}</p>
                                {m.delta && (
                                  <span className="block truncate font-mono text-[10px]" style={{ color: theme.secondaryColor }}>
                                    {m.delta}
                                  </span>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 2. Table (Interactive Search & Sort) */}
                      {block.type === "Table" && (
                        <div className="space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="font-semibold">{block.title}</p>
                            <div className="flex items-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const colCount = (block.columns ?? ["Item", "Status", "Owner"]).length;
                                  const newRow = Array.from({ length: colCount }, (_, c) =>
                                    c === 0 ? `Demo Entry ${(extraRowsByBlock[block.id]?.length ?? 0) + 1}` : c === 1 ? "Active" : "Local Demo",
                                  );
                                  setExtraRowsByBlock((prev) => ({
                                    ...prev,
                                    [block.id]: [...(prev[block.id] ?? []), newRow],
                                  }));
                                  triggerToast("Added local demo row");
                                }}
                                className={cn("border px-2 py-1 font-mono text-[10px]", btnRadiusClass)}
                                style={{ borderColor: theme.borderColor }}
                              >
                                + Demo Row
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSortAsc((s) => !s);
                                }}
                                className={cn("border px-2 py-1 font-mono text-[10px]", btnRadiusClass)}
                                style={{ borderColor: theme.borderColor }}
                              >
                                Sort {sortAsc ? "↑" : "↓"}
                              </button>
                              {block.ctaLabel && (
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCta(block);
                                  }}
                                  className={cn("px-3 py-1 text-xs font-semibold", btnRadiusClass)}
                                  style={getButtonStyle()}
                                >
                                  {block.ctaLabel}
                                </button>
                              )}
                            </div>
                          </div>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs">
                              <thead>
                                <tr className="border-b" style={{ borderColor: theme.borderColor }}>
                                  {(block.columns ?? ["Name", "Status", "Owner"]).map((col) => (
                                    <th key={col} className={cn("py-2 pr-3 font-mono text-[10px] uppercase", mutedClass)}>
                                      {col}
                                    </th>
                                  ))}
                                </tr>
                              </thead>
                              <tbody className="divide-y" style={{ borderColor: theme.borderColor }}>
                                {(() => {
                                  const baseRows = block.rows ?? [
                                    ["Core Module", "Active", "Team A"],
                                    ["Mobile Sync", "In Review", "Team B"],
                                  ];
                                  const rawRows = [...baseRows, ...(extraRowsByBlock[block.id] ?? [])];
                                  const filtered = searchValue.trim()
                                    ? rawRows.filter((r) =>
                                        r.some((cell) => cell.toLowerCase().includes(searchValue.toLowerCase())),
                                      )
                                    : rawRows;
                                  const sorted = [...filtered].sort((a, b) =>
                                    sortAsc ? (a[0] ?? "").localeCompare(b[0] ?? "") : (b[0] ?? "").localeCompare(a[0] ?? ""),
                                  );
                                  return sorted.map((row, rIdx) => (
                                    <tr key={rIdx} className="hover:opacity-85">
                                      {row.map((cell, cIdx) => (
                                        <td key={cIdx} className="py-2 pr-3">
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ));
                                })()}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* 3. Tabs */}
                      {block.type === "Tabs" && (
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={cn("font-mono text-[10px] uppercase", mutedClass)}>{block.title}</span>
                          <div className="flex flex-wrap gap-1.5">
                            {(block.items ?? ["Overview", "Activity", "Settings"]).map((tab, tIdx) => {
                              const activeIdx = activeTabByBlock[block.id] ?? 0;
                              const isTabActive = activeIdx === tIdx;
                              return (
                                <button
                                  key={tab}
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setActiveTabByBlock((prev) => ({ ...prev, [block.id]: tIdx }));
                                    triggerToast(`Switched tab to "${tab}"`);
                                  }}
                                  className={cn("px-3 py-1 text-xs font-medium transition-colors", btnRadiusClass)}
                                  style={
                                    isTabActive
                                      ? { backgroundColor: theme.primaryColor, color: "#FFFFFF" }
                                      : { border: `1px solid ${theme.borderColor}` }
                                  }
                                >
                                  {tab}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* 4. Input */}
                      {block.type === "Input" && (
                        <input
                          type="text"
                          value={searchValue}
                          onChange={(e) => setSearchValue(e.target.value)}
                          onClick={(e) => e.stopPropagation()}
                          placeholder={block.title}
                          className={cn("w-full border px-3 py-2 text-xs focus:outline-none", btnRadiusClass)}
                          style={{ borderColor: theme.borderColor, backgroundColor: theme.backgroundColor }}
                        />
                      )}

                      {/* 5. Dropdown */}
                      {block.type === "Dropdown" && (
                        <div className="flex items-center justify-between gap-2">
                          <label className="text-xs font-medium">{block.title}</label>
                          <select
                            value={dropdownByBlock[block.id] ?? block.items?.[0] ?? "All"}
                            onClick={(e) => e.stopPropagation()}
                            onChange={(e) => {
                              setDropdownByBlock((prev) => ({ ...prev, [block.id]: e.target.value }));
                              triggerToast(`Filter: ${e.target.value}`);
                            }}
                            className={cn("border px-2.5 py-1.5 text-xs focus:outline-none", btnRadiusClass)}
                            style={{ borderColor: theme.borderColor, backgroundColor: theme.backgroundColor }}
                          >
                            {(block.items ?? ["All", "Recent", "Archived"]).map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* 6. Chart */}
                      {block.type === "Chart" && (
                        <div>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold">{block.title}</p>
                              {block.subtitle && <p className={cn("mt-0.5 text-xs", mutedClass)}>{block.subtitle}</p>}
                            </div>
                            <span className="font-mono text-[10px]" style={{ color: theme.secondaryColor }}>
                              +18.4% trend
                            </span>
                          </div>
                          <div className="mt-4 flex h-24 items-end gap-2">
                            {[
                              { h: 42, lbl: "Mon" },
                              { h: 68, lbl: "Tue" },
                              { h: 55, lbl: "Wed" },
                              { h: 86, lbl: "Thu" },
                              { h: 74, lbl: "Fri" },
                              { h: 92, lbl: "Sat" },
                            ].map((bar, i) => (
                              <div key={bar.lbl} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                                <div
                                  className="w-full rounded-t transition-all"
                                  style={{
                                    height: `${bar.h}%`,
                                    backgroundColor: i % 2 === 0 ? theme.primaryColor : theme.secondaryColor,
                                  }}
                                />
                                <span className={cn("font-mono text-[9px]", mutedClass)}>{bar.lbl}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 7. Form & AuthLayout (Interactive Demo Validation) */}
                      {(block.type === "Form" || block.type === "AuthLayout") && (
                        <div className="space-y-2.5">
                          <div>
                            <p className="font-semibold">{block.title}</p>
                            {block.subtitle && <p className={cn("text-xs", mutedClass)}>{block.subtitle}</p>}
                          </div>
                          {(block.items ?? ["Email", "Password"]).map((field) => {
                            const key = `${block.id}:${field}`;
                            return (
                              <input
                                key={field}
                                type="text"
                                value={formValues[key] ?? ""}
                                onClick={(e) => e.stopPropagation()}
                                onChange={(e) => {
                                  setFormValues((prev) => ({ ...prev, [key]: e.target.value }));
                                  setFormError((prev) => ({ ...prev, [block.id]: "" }));
                                }}
                                placeholder={field}
                                className={cn("w-full border px-3 py-2 text-xs focus:outline-none", btnRadiusClass)}
                                style={{ borderColor: theme.borderColor, backgroundColor: theme.backgroundColor }}
                              />
                            );
                          })}
                          {formError[block.id] && (
                            <p className="text-[11px] text-rose-400">{formError[block.id]}</p>
                          )}
                          {block.ctaLabel && (
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const fields = block.items ?? ["Email", "Password"];
                                  for (const f of fields) {
                                    const val = (formValues[`${block.id}:${f}`] ?? "").trim();
                                    if (!val) {
                                      setFormError((prev) => ({
                                        ...prev,
                                        [block.id]: `Please enter "${f}" before submitting.`,
                                      }));
                                      return;
                                    }
                                    if (/email/i.test(f) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
                                      setFormError((prev) => ({
                                        ...prev,
                                        [block.id]: `Please enter a valid email address for "${f}".`,
                                      }));
                                      return;
                                    }
                                    if (/password/i.test(f) && val.length < 6) {
                                      setFormError((prev) => ({
                                        ...prev,
                                        [block.id]: `Password must be at least 6 characters (demo rule).`,
                                      }));
                                      return;
                                    }
                                    if (/number|amount|rate|phone/i.test(f) && !/\d/.test(val)) {
                                      setFormError((prev) => ({
                                        ...prev,
                                        [block.id]: `"${f}" should include numeric digits.`,
                                      }));
                                      return;
                                    }
                                  }
                                  setFormError((prev) => ({ ...prev, [block.id]: "" }));
                                  handleCta(block);
                                }}
                                className={cn("px-4 py-2 text-xs font-semibold", btnRadiusClass)}
                                style={getButtonStyle()}
                              >
                                {block.ctaLabel}
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const cleared: Record<string, string> = { ...formValues };
                                  for (const f of block.items ?? ["Email", "Password"]) {
                                    delete cleared[`${block.id}:${f}`];
                                  }
                                  setFormValues(cleared);
                                  setFormError((prev) => ({ ...prev, [block.id]: "" }));
                                }}
                                className={cn("border px-3 py-2 text-xs", btnRadiusClass)}
                                style={{ borderColor: theme.borderColor }}
                              >
                                Reset
                              </button>
                            </div>
                          )}
                          <p className={cn("font-mono text-[10px]", mutedClass)}>
                            Demo form — not connected to a live backend.
                          </p>
                        </div>
                      )}

                      {/* 8. ProductCard & Pricing */}
                      {(block.type === "ProductCard" || block.type === "Pricing") && (
                        <div className="space-y-3">
                          <div className="flex items-center justify-between">
                            <p className="font-semibold">{block.title}</p>
                            {block.ctaLabel && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCta(block);
                                }}
                                className={cn("px-3 py-1 text-xs font-semibold", btnRadiusClass)}
                                style={getButtonStyle()}
                              >
                                {block.ctaLabel}
                              </button>
                            )}
                          </div>
                          <div className={cn("grid gap-2.5", viewport === "mobile" ? "grid-cols-1" : "grid-cols-1 @md:grid-cols-3")}>
                            {(block.items ?? ["Option A", "Option B", "Option C"]).map((item, idx) => (
                              <div
                                key={item}
                                className={cn("flex flex-col justify-between border p-3", radiusClass)}
                                style={{
                                  borderColor: idx === 1 && block.type === "Pricing" ? theme.primaryColor : theme.borderColor,
                                  backgroundColor: theme.backgroundColor,
                                }}
                              >
                                <div>
                                  <div
                                    className={cn("mb-2 h-14 w-full opacity-20", btnRadiusClass)}
                                    style={{ backgroundColor: idx % 2 === 0 ? theme.primaryColor : theme.secondaryColor }}
                                  />
                                  <p className="text-xs font-semibold">{item}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleCta(block);
                                  }}
                                  className={cn("mt-2.5 w-full py-1 text-[11px] font-medium", btnRadiusClass)}
                                  style={getButtonStyle()}
                                >
                                  Select
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* 9. Hero, Card, ProfileCard, Badge, Button, Modal, Footer */}
                      {![
                        "StatsCard",
                        "Table",
                        "Tabs",
                        "Input",
                        "Dropdown",
                        "Chart",
                        "Form",
                        "AuthLayout",
                        "ProductCard",
                        "Pricing",
                      ].includes(block.type) && (
                        <div>
                          <div className="flex flex-wrap items-start justify-between gap-2">
                            <div className="flex items-start gap-3">
                              {block.type === "ProfileCard" && (
                                <div
                                  className="grid size-10 shrink-0 place-items-center rounded-full font-display text-sm font-bold text-white"
                                  style={{ backgroundColor: theme.primaryColor }}
                                >
                                  {block.title.slice(0, 2).toUpperCase()}
                                </div>
                              )}
                              <div>
                                <span className="font-mono text-[10px] uppercase" style={{ color: theme.secondaryColor }}>
                                  {block.type}
                                </span>
                                <p className="mt-0.5 font-semibold">{block.title}</p>
                                {block.subtitle && <p className={cn("mt-1 text-xs", mutedClass)}>{block.subtitle}</p>}
                              </div>
                            </div>
                            {block.ctaLabel && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  handleCta(block);
                                }}
                                className={cn("px-3.5 py-1.5 text-xs font-semibold", btnRadiusClass)}
                                style={getButtonStyle()}
                              >
                                {block.ctaLabel}
                              </button>
                            )}
                          </div>

                          {block.items && block.items.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                              {block.items.map((item) => (
                                <span
                                  key={item}
                                  className={cn("border px-2.5 py-1 text-[11px]", btnRadiusClass)}
                                  style={{ borderColor: theme.borderColor, backgroundColor: theme.backgroundColor }}
                                >
                                  {item}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Tabs Navigation */}
        {theme.navigationStyle === "bottom-tabs" && (
          <nav
            aria-label="Preview bottom tabs"
            className="grid grid-cols-4 border-t"
            style={{ backgroundColor: theme.surfaceColor, borderColor: theme.borderColor }}
          >
            {spec.screens.slice(0, 4).map((scr) => (
              <button
                key={scr.id}
                type="button"
                onClick={() => onSelectScreen(scr.id)}
                className="truncate px-2 py-2.5 text-center text-[11px] font-medium"
                style={scr.id === activeScreen.id ? { color: theme.primaryColor, fontWeight: 700 } : { opacity: 0.7 }}
              >
                {scr.name}
              </button>
            ))}
          </nav>
        )}

        {/* Controlled Demo Modal */}
        {modalBlock && (
          <div className="border-t p-4" style={{ backgroundColor: theme.surfaceColor, borderColor: theme.borderColor }}>
            <div className="flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-bold">{modalBlock.title}</p>
                {modalBlock.subtitle && <p className={cn("text-[11px]", mutedClass)}>{modalBlock.subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={() => setModalBlock(null)}
                className="rounded border px-2.5 py-1 text-xs"
                style={{ borderColor: theme.borderColor }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
});
