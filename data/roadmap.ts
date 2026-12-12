export type RoadmapStatus = "Under Review" | "Planned" | "In Development" | "Released" | "Declined";

export type RoadmapItem = {
  id: string;
  productSlug: "kidlearn" | "lumora" | "gr-m3u-player" | "talkbridge";
  productName: string;
  type: "Feature" | "Enhancement";
  title: string;
  summary: string;
  status: RoadmapStatus;
};

/**
 * Verified product tracks based on current Google Play release & closed-testing status.
 */
export const roadmapItems: RoadmapItem[] = [
  {
    id: "rm-kidlearn-live",
    productSlug: "kidlearn",
    productName: "KidLearn",
    type: "Feature",
    title: "Core Subjects, 5-Language Adventure & XP Mastery",
    summary: "Maths, English, Science, Geography, Hindi/French/Spanish/German/Japanese vocabulary, and brain games.",
    status: "Released",
  },
  {
    id: "rm-lumora-beta",
    productSlug: "lumora",
    productName: "Lumora",
    type: "Feature",
    title: "Charging Telemetry & Per-App Battery Analytics",
    summary: "Live wattage/voltage diagnostics, thermal tracking, and customizable charging animations in Closed Testing.",
    status: "In Development",
  },
  {
    id: "rm-grm3u-beta",
    productSlug: "gr-m3u-player",
    productName: "GR M3U Player Pro",
    type: "Feature",
    title: "4K ExoPlayer, PiP & Android TV Support",
    summary: "Hardware-accelerated M3U/Xtream streaming across phones, tablets, and Android TV in Closed Testing.",
    status: "In Development",
  },
  {
    id: "rm-talkbridge-beta",
    productSlug: "talkbridge",
    productName: "TalkBridge",
    type: "Feature",
    title: "On-Device Whisper Offline Speech Translation",
    summary: "Private 100+ language speech-to-speech and camera text translation with zero cloud uploads.",
    status: "In Development",
  },
];
