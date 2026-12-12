"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Tracks privacy-safe App Router route transitions without PII.
 */
export function RouteAnalytics() {
  const pathname = usePathname();

  useEffect(() => {
    trackEvent("page_view", { path: pathname }, { onceKey: pathname });

    if (pathname.startsWith("/products")) {
      trackEvent("product_page_visit", { path: pathname }, { onceKey: pathname });
    } else if (pathname.startsWith("/portfolio")) {
      trackEvent("portfolio_visit", { path: pathname }, { onceKey: pathname });
    } else if (
      pathname.startsWith("/insights") ||
      pathname.startsWith("/support") ||
      pathname.startsWith("/updates")
    ) {
      trackEvent("documentation_visit", { path: pathname }, { onceKey: pathname });
    }
  }, [pathname]);

  return null;
}
