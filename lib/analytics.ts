export type AnalyticsEventName =
  | "page_view"
  | "product_page_visit"
  | "portfolio_visit"
  | "documentation_visit"
  | "scope_builder_started"
  | "scope_builder_completed"
  | "contact_form_submitted"
  | "callback_requested"
  | "whatsapp_clicked"
  | "package_requested"
  | "product_demo_used"
  | "product_download_clicked"
  | "discovery_call_booked";

const firedOnce = new Set<string>();

/**
 * Privacy-safe client event tracker.
 * Never transmits PII (emails, names, messages, or credentials).
 */
export function trackEvent(
  name: AnalyticsEventName,
  metadata?: Record<string, string | number | boolean>,
  options?: { onceKey?: string },
) {
  if (typeof window === "undefined") return;

  if (options?.onceKey) {
    const key = `${name}:${options.onceKey}`;
    if (firedOnce.has(key)) return;
    firedOnce.add(key);
  }

  try {
    const safeDetail = { event: name, ...(metadata ?? {}) };
    window.dispatchEvent(new CustomEvent("gr:analytics", { detail: safeDetail }));

    // Optional Cloudflare Zaraz / Google Analytics bridge if ever enabled in Cloudflare Dashboard.
    const win = window as unknown as {
      zaraz?: { track?: (eventName: string, props?: Record<string, unknown>) => void };
    };
    win.zaraz?.track?.(name, metadata);
  } catch {
    // Analytics must never interrupt user interactions.
  }
}
