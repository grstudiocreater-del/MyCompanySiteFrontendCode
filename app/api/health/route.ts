export const dynamic = "force-dynamic";

/**
 * Live runtime health endpoint for /status.
 * Returns actual Worker & delivery configuration status without exposing secrets.
 */
export async function GET() {
  const hasEmailProvider = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL);
  const hasWebhook = Boolean(process.env.CONTACT_WEBHOOK_URL);

  return Response.json(
    {
      ok: true,
      checkedAt: new Date().toISOString(),
      services: {
        websiteRuntime: "operational",
        contactDelivery: hasEmailProvider || hasWebhook ? "configured" : "not-configured",
      },
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    },
  );
}
