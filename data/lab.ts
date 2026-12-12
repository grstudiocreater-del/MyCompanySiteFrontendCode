export type LabExperiment = {
  slug: string;
  title: string;
  category: "Mobile" | "Web & Edge" | "Real-Time" | "AI & Privacy";
  summary: string;
  techStack: string[];
  codeSnippet: string;
  demoHref: string;
  explanation: string;
};

export const labExperiments: LabExperiment[] = [
  {
    slug: "edge-validation-contract",
    title: "Shared Client-Server Validation Contract",
    category: "Web & Edge",
    summary:
      "Zero-dependency TypeScript normalization and validation shared between React forms and Cloudflare Worker API routes.",
    techStack: ["TypeScript", "Next.js 16", "Cloudflare Workers"],
    demoHref: "/api-playground",
    explanation:
      "Sharing pure validation functions guarantees identical character limits, email regex checks, and field-level error keys on both client and server without duplicating schema logic.",
    codeSnippet: `export function normalizeContact(input: unknown): ContactInput {
  const src = (input && typeof input === "object" ? input : {}) as Record<string, unknown>;
  const read = (k: ContactField) => (typeof src[k] === "string" ? src[k].trim() : "");
  return { name: read("name"), email: read("email"), subject: read("subject"), message: read("message") };
}`,
  },
  {
    slug: "on-device-whisper-pipeline",
    title: "On-Device Speech Translation Pipeline",
    category: "AI & Privacy",
    summary:
      "Quantized local speech recognition and dual-speaker translation architecture powering TalkBridge without cloud audio uploads.",
    techStack: ["Kotlin", "Whisper AI", "Android AudioRecord"],
    demoHref: "/products/talkbridge",
    explanation:
      "Running quantized neural models on a background dispatcher keeps the Android UI thread at 60fps while guaranteeing user voice data never leaves the device.",
    codeSnippet: `// Offload audio chunk inference from UI thread
scope.launch(Dispatchers.Default) {
  val transcript = whisperEngine.transcribe(audioBuffer, languageCode)
  _uiState.update { it.copy(sourceText = transcript) }
}`,
  },
  {
    slug: "realtime-dispatch-state-sync",
    title: "Resilient Real-Time Dispatch State Sync",
    category: "Real-Time",
    summary:
      "Combining Socket.IO live events with versioned state snapshots and idempotent REST reconciliation for mobile marketplaces.",
    techStack: ["React Native", "Socket.IO", "TypeScript", "Google Maps"],
    demoHref: "/portfolio/stuc",
    explanation:
      "Cellular drops during active dispatch can lose socket events. Comparing monotonic state versions on reconnect automatically reconciles missed transitions.",
    codeSnippet: `socket.on("job:update", (event: JobEvent) => {
  if (event.version <= currentJob.version) return; // ignore stale event
  dispatch(reconcileJobState(event));
});`,
  },
  {
    slug: "battery-telemetry-sampling",
    title: "Real-Time Battery & Thermal Telemetry",
    category: "Mobile",
    summary:
      "Non-blocking Android BatteryManager sampling for voltage, wattage, and thermal diagnostics in Lumora.",
    techStack: ["Kotlin", "Jetpack Compose", "Android BatteryManager"],
    demoHref: "/products/lumora",
    explanation:
      "Sampling voltage and current_now on controlled intervals and formatting immutable UI state prevents excessive Jetpack Compose recompositions.",
    codeSnippet: `val currentMa = batteryManager.getIntProperty(BatteryManager.BATTERY_PROPERTY_CURRENT_NOW) / 1000f
val watts = (voltageMv / 1000f) * kotlin.math.abs(currentMa / 1000f)`,
  },
];
