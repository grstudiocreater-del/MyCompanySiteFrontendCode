"use client";

import { useState } from "react";
import type { ArchitectureBlueprint, ArchitectureNode } from "@/data/architectures";
import { cn } from "@/lib/utils";

const layers: ArchitectureNode["layer"][] = [
  "Frontend",
  "Caching",
  "Backend",
  "Database",
  "Infrastructure",
];

export function ArchitectureExplorer({ blueprints }: { blueprints: ArchitectureBlueprint[] }) {
  const [selectedId, setSelectedId] = useState(blueprints[0]?.id ?? "mobile");
  const blueprint = blueprints.find((b) => b.id === selectedId) ?? blueprints[0];
  const [selectedNodeId, setSelectedNodeId] = useState<string>(blueprint?.nodes[0]?.id ?? "");

  const activeNode =
    blueprint?.nodes.find((n) => n.id === selectedNodeId) ?? blueprint?.nodes[0] ?? null;

  return (
    <div className="space-y-8">
      {/* Architecture Selector */}
      <div role="tablist" aria-label="Select architecture blueprint" className="flex flex-wrap gap-2">
        {blueprints.map((item) => {
          const active = item.id === blueprint.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setSelectedId(item.id);
                setSelectedNodeId(item.nodes[0]?.id ?? "");
              }}
              className={cn(
                "min-h-10 rounded-full border px-4 py-1.5 font-mono text-xs transition-all",
                active
                  ? "border-[#555BFF] bg-[#555BFF]/20 text-white shadow-[0_0_18px_rgba(85,91,255,0.28)]"
                  : "border-[#E8EAF0]/12 bg-[#171B26]/70 text-[#E8EAF0]/70 hover:text-white",
              )}
            >
              {item.title}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Interactive Layered Diagram */}
        <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 sm:p-8">
          <p className="font-mono text-xs tracking-[0.16em] text-[#65D9E8] uppercase">
            Layered System Diagram
          </p>
          <p className="mt-2 text-sm text-[#E8EAF0]/75">{blueprint.summary}</p>

          <div className="mt-6 space-y-3">
            {layers.map((layer) => {
              const nodes = blueprint.nodes.filter((n) => n.layer === layer);
              if (nodes.length === 0) return null;
              return (
                <div
                  key={layer}
                  className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-4"
                >
                  <p className="font-mono text-[10px] tracking-wider text-[#A477FF] uppercase">
                    {layer} Layer
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2.5">
                    {nodes.map((node) => {
                      const isNodeActive = activeNode?.id === node.id;
                      return (
                        <button
                          key={node.id}
                          type="button"
                          aria-pressed={isNodeActive}
                          onClick={() => setSelectedNodeId(node.id)}
                          className={cn(
                            "rounded-xl border px-4 py-2.5 text-left text-sm font-medium transition-all",
                            isNodeActive
                              ? "border-[#65D9E8] bg-[#65D9E8]/15 text-white shadow-[0_0_16px_rgba(101,217,232,0.2)]"
                              : "border-[#E8EAF0]/12 bg-[#171B26] text-[#E8EAF0]/80 hover:border-[#555BFF]/50 hover:text-white",
                          )}
                        >
                          {node.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Component Inspector & Communication Flows */}
        <div className="space-y-6">
          {activeNode && (
            <div className="rounded-[28px] border border-[#555BFF]/35 bg-[#171B26]/85 p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#65D9E8] uppercase">
                Selected Component · {activeNode.layer}
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-white">{activeNode.name}</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#E8EAF0]/80">{activeNode.responsibility}</p>

              {activeNode.connectsTo.length > 0 && (
                <div className="mt-5 border-t border-[#E8EAF0]/10 pt-4">
                  <p className="font-mono text-[10px] tracking-wider text-[#E8EAF0]/55 uppercase">
                    Communicates With
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeNode.connectsTo.map((target) => (
                      <span
                        key={target}
                        className="rounded-lg border border-[#E8EAF0]/12 bg-[#080A0F] px-2.5 py-1 font-mono text-xs text-[#65D9E8]"
                      >
                        → {target}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/80 p-6 sm:p-8">
            <p className="font-mono text-[11px] tracking-[0.16em] text-[#A477FF] uppercase">
              Communication Flows
            </p>
            <ul className="mt-4 space-y-3">
              {blueprint.flows.map((flow) => (
                <li
                  key={flow}
                  className="rounded-xl border border-[#E8EAF0]/10 bg-[#080A0F]/80 p-3.5 font-mono text-xs leading-relaxed text-[#E8EAF0]/85"
                >
                  {flow}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
