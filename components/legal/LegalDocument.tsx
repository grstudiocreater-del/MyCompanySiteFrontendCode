import { Fragment } from "react";
import type { LegalDocument as LegalDocumentType } from "@/types/common";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { brand } from "@/lib/brand";

/** Tokens substituted from brand.legal (lib/brand.ts). */
const TOKENS: Record<string, string> = {
  "[COMPANY NAME]": brand.legal.companyName,
  "[CONTACT EMAIL]": brand.legal.contactEmail,
  "[EFFECTIVE DATE]": brand.legal.effectiveDate,
  "[REGISTERED ADDRESS]": brand.legal.address,
  "[JURISDICTION]": brand.legal.jurisdiction,
};

/** Unfilled [TOKENS] and {{editorial notes}}. */
const PLACEHOLDER = /(\[[A-Z][A-Z ]*\]|\{\{[^}]+\}\})/;

function resolveTokens(text: string) {
  return text.replace(/\[[A-Z][A-Z ]*\]/g, (token) => TOKENS[token] ?? token);
}

/** Renders legal text with brand values filled in and remaining placeholders clearly highlighted. */
function RichText({ text }: { text: string }) {
  const parts = resolveTokens(text).split(new RegExp(PLACEHOLDER.source, "g"));
  return (
    <>
      {parts.map((part, index) =>
        PLACEHOLDER.test(part) ? (
          <mark
            key={index}
            title="Placeholder — confirm or replace before publishing"
            className="rounded-md border border-[#555BFF]/35 bg-[#555BFF]/18 px-1.5 py-0.5 text-[#65D9E8] [box-decoration-break:clone]"
          >
            <span className="sr-only">Placeholder: </span>
            {part.startsWith("{{") ? part.slice(2, -2) : part}
          </mark>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}

function TableOfContents({ doc }: { doc: LegalDocumentType }) {
  return (
    <ol className="space-y-1 text-sm">
      {doc.sections.map((section, index) => (
        <li key={section.id}>
          <a
            href={`#${section.id}`}
            className="group flex min-h-8 items-baseline gap-3 rounded-lg px-2 py-1.5 text-[#E8EAF0]/65 transition-colors hover:bg-white/[0.04] hover:text-white"
          >
            <span className="font-mono text-xs text-[#65D9E8]/75 transition-colors group-hover:text-[#65D9E8]">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span>{section.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export function LegalDocument({ doc }: { doc: LegalDocumentType }) {
  const hasPlaceholders = PLACEHOLDER.test(resolveTokens(JSON.stringify(doc)));

  return (
    <div className="bg-[#080A0F]">
      <header className="relative overflow-hidden border-b border-[#E8EAF0]/10">
        <div
          aria-hidden
          className="pointer-events-none absolute -top-36 left-1/2 h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(85,91,255,0.14),rgba(164,119,255,0.06)_45%,transparent_72%)] blur-3xl"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(232,234,240,0.06)_1px,transparent_0)] bg-size-[24px_24px] mask-[radial-gradient(ellipse_75%_85%_at_75%_0%,black,transparent_75%)] opacity-35"
        />

        <Container className="relative z-10 pt-14 pb-12 sm:pt-20 sm:pb-16">
          <div className="max-w-3xl">
            <p className="kinetic-mask inline-flex items-center gap-2.5 font-mono text-[11px] font-medium tracking-[0.18em] text-[#65D9E8] uppercase">
              <span aria-hidden className="size-1.5 rounded-full bg-[#555BFF] shadow-[0_0_10px_#555BFF]" />
              <span>GR // Legal</span>
            </p>
            <h1 className="kinetic-mask mt-4 font-display text-[2.5rem] leading-[1.02] font-extrabold tracking-[-0.04em] text-[#E8EAF0] [animation-delay:80ms] sm:text-6xl">
              {doc.title}
            </h1>
            <p className="kinetic-mask mt-5 text-base leading-relaxed text-[#E8EAF0]/75 [animation-delay:160ms] sm:text-lg">
              {doc.intro}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E8EAF0]/12 bg-[#171B26]/80 px-3.5 py-1.5 font-mono text-xs tracking-wider text-[#E8EAF0]/70 uppercase">
              <span>Last updated:</span>
              <RichText text={doc.lastUpdated} />
            </div>
          </div>
        </Container>
      </header>

      <Container className="grid gap-12 py-14 sm:py-20 lg:grid-cols-[260px_1fr] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <details className="group rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/80 p-5 lg:hidden">
            <summary className="flex cursor-pointer items-center justify-between font-mono text-xs tracking-wider text-[#E8EAF0] uppercase">
              <span>On this page</span>
              <Icon name="plus" size={16} className="text-[#65D9E8] transition-transform duration-300 group-open:rotate-45" />
            </summary>
            <div className="mt-4 border-t border-[#E8EAF0]/10 pt-3">
              <TableOfContents doc={doc} />
            </div>
          </details>

          <div className="hidden rounded-2xl border border-[#E8EAF0]/12 bg-[#171B26]/70 p-5 backdrop-blur-md lg:block">
            <p className="mb-3 px-2 font-mono text-[11px] tracking-[0.16em] text-[#65D9E8] uppercase">On this page</p>
            <TableOfContents doc={doc} />
          </div>
        </nav>

        <div className="max-w-[68ch]">
          {hasPlaceholders && (
            <aside className="mb-12 flex gap-3 rounded-2xl border border-[#555BFF]/30 bg-[#171B26]/80 p-5 text-sm leading-relaxed text-[#E8EAF0]/80">
              <Icon name="pen" size={18} className="mt-0.5 shrink-0 text-[#65D9E8]" />
              <p>
                Highlighted text marks details that still need to be filled in or confirmed. This document is a template
                and should be reviewed before it is relied upon.
              </p>
            </aside>
          )}

          <div className="divide-y divide-[#E8EAF0]/10">
            {doc.sections.map((section, index) => (
              <section
                key={section.id}
                id={section.id}
                aria-labelledby={`${section.id}-title`}
                className="scroll-mt-24 py-10 first:pt-0"
              >
                <h2
                  id={`${section.id}-title`}
                  className="flex items-baseline gap-3 font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0]"
                >
                  <span className="font-mono text-sm font-normal text-[#65D9E8]">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{section.title}</span>
                </h2>
                <div className="mt-4 space-y-4 text-[17px] leading-[1.75] text-[#E8EAF0]/80">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>
                      <RichText text={paragraph} />
                    </p>
                  ))}
                  {section.list && (
                    <ul className="space-y-2.5 pl-1">
                      {section.list.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 rounded-full bg-[#555BFF]" />
                          <span>
                            <RichText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>
        </div>
      </Container>
    </div>
  );
}
