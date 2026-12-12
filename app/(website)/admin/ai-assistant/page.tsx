import type { Metadata } from "next";
import { AdminAiAssistant } from "@/components/admin/AdminAiAssistant";
import { AdminShell } from "@/components/admin/AdminShell";
import { createMetadata } from "@/lib/metadata";

export const metadata: Metadata = {
  ...createMetadata({ title: "AI Business Assistant — Admin", path: "/admin/ai-assistant" }),
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminAiAssistantPage() {
  return (
    <AdminShell
      title="AI Business Assistant."
      description="Role-gated, audit-logged operational assistant for querying leads, projects, and invoices."
      activePath="/admin/ai-assistant"
    >
      {() => <AdminAiAssistant />}
    </AdminShell>
  );
}
