export type ChangelogEntry = {
  id: string;
  productSlug: "kidlearn" | "lumora" | "gr-m3u-player" | "talkbridge";
  productName: string;
  track: "Production" | "Closed Testing";
  version: string;
  title: string;
  summary: string;
  highlights: string[];
};

export const changelogEntries: ChangelogEntry[] = [
  {
    id: "kidlearn-production",
    productSlug: "kidlearn",
    productName: "KidLearn",
    track: "Production",
    version: "Google Play Live",
    title: "Core Subjects, Language Adventure & XP Progress",
    summary:
      "KidLearn is live on Google Play with curriculum-aligned Maths, English, Science, Geography, 5 languages, and offline-friendly brain games.",
    highlights: [
      "Maths Adventure covering Addition, Subtraction, Multiplication, and Division",
      "Language Adventure supporting Hindi, French, Spanish, German, and Japanese",
      "Interactive Story Builder, drawing canvas, and XP mastery tracking",
    ],
  },
  {
    id: "lumora-beta",
    productSlug: "lumora",
    productName: "Lumora",
    track: "Closed Testing",
    version: "Beta Track",
    title: "Real-Time Charging Telemetry & Battery Health Diagnostics",
    summary:
      "Closed-testing release delivering live wattage/voltage telemetry, per-app battery analytics, and customizable charging themes.",
    highlights: [
      "Live charging speed, voltage, wattage, and thermal monitoring",
      "Per-app hourly screen-on power usage diagnostics",
      "Custom charging animations: Classic, Wave, Pulse, Glow, and Robot Android",
    ],
  },
  {
    id: "grm3u-beta",
    productSlug: "gr-m3u-player",
    productName: "GR M3U Player Pro",
    track: "Closed Testing",
    version: "Beta Track",
    title: "Hardware-Accelerated 4K ExoPlayer & Android TV Support",
    summary:
      "Closed-testing build optimized for smooth M3U/Xtream playlist playback across phones, tablets, and Android TV.",
    highlights: [
      "4K Ultra HD & HDR hardware-accelerated decoding powered by ExoPlayer",
      "Auto Picture-in-Picture (PiP), background audio, and custom buffer tuning",
      "Unified interface for Android TV, tablets, and mobile devices",
    ],
  },
  {
    id: "talkbridge-beta",
    productSlug: "talkbridge",
    productName: "TalkBridge",
    track: "Closed Testing",
    version: "Beta Track",
    title: "On-Device Whisper Speech Recognition & 100+ Languages",
    summary:
      "Closed-testing release bringing private, offline-capable speech-to-speech and camera photo translation.",
    highlights: [
      "On-device Whisper neural speech recognition with zero cloud uploads",
      "Dual-speaker split-screen mode for hands-free live conversations",
      "Instant camera snapshot text translation across 100+ languages",
    ],
  },
];
