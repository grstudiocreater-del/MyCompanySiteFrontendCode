import Link from "next/link";
import type { ReactNode } from "react";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { getServerSession, isAdminSession } from "@/lib/auth";
import { getD1Database } from "@/lib/db";
import { cn } from "@/lib/utils";

const adminNav = [
  { label: "Overview", href: "/admin" },
  { label: "CRM & Pipeline", href: "/admin/crm" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Proposals", href: "/admin/proposals" },
  { label: "Finance", href: "/admin/finance" },
  { label: "Automations", href: "/admin/automations" },
  { label: "AI Assistant", href: "/admin/ai-assistant" },
  { label: "BI Analytics", href: "/admin/analytics/business" },
  { label: "Team", href: "/admin/team" },
  { label: "Documents", href: "/admin/documents" },
  { label: "Notifications", href: "/admin/notifications" },
  { label: "Reports", href: "/admin/reports" },
] as const;

type AdminShellProps = {
  title: string;
  description: string;
  activePath: string;
  children: (ctx: { dbAvailable: boolean }) => ReactNode;
};

/**
 * Shared server-enforced RBAC shell for all /admin/* routes.
 */
export async function AdminShell({ title, description, activePath, children }: AdminShellProps) {
  const session = await getServerSession();
  const isAuthorized = isAdminSession(session);
  const configured = Boolean(process.env.ADMIN_ACCESS_TOKEN?.trim());
  const db = isAuthorized ? await getD1Database() : null;

  return (
    <>
      <PageHeader
        eyebrow="GR // Command Center"
        title={title}
        description={description}
      />

      <section className="bg-[#080A0F] py-12 sm:py-16">
        <Container className="space-y-8">
          {!isAuthorized ? (
            <div className="mx-auto max-w-xl">
              <AdminLoginForm configured={configured} />
            </div>
          ) : (
            <>
              <nav aria-label="Admin Navigation" className="flex flex-wrap gap-2 border-b border-[#E8EAF0]/10 pb-5">
                {adminNav.map((item) => {
                  const active = activePath === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors",
                        active
                          ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                          : "border-[#E8EAF0]/12 bg-[#171B26]/75 text-[#E8EAF0]/70 hover:text-white",
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>

              {!db && (
                <div className="rounded-2xl border border-amber-400/30 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200/90 sm:text-sm">
                  <strong>Cloudflare D1 Not Bound:</strong> Bind <code className="font-mono text-white">DB</code> in <code className="font-mono text-white">wrangler.jsonc</code> and apply <code className="font-mono text-white">db/schema.sql</code> to store and query live CRM, project, finance, and automation records.
                </div>
              )}

              {children({ dbAvailable: Boolean(db) })}
            </>
          )}
        </Container>
      </section>
    </>
  );
}
