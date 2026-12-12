"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { trackEvent } from "@/lib/analytics";
import { cn } from "@/lib/utils";

type TabId = "kidlearn" | "lumora" | "talkbridge";

const quizQuestions = [
  { prompt: "7 × 8 = ?", options: ["54", "56", "64", "48"], answer: "56" },
  { prompt: "15 + 27 = ?", options: ["42", "41", "43", "32"], answer: "42" },
  { prompt: "9 × 6 = ?", options: ["52", "54", "56", "45"], answer: "54" },
  { prompt: "48 ÷ 6 = ?", options: ["6", "7", "8", "9"], answer: "8" },
] as const;

const lumoraModes = [
  { id: "fast", label: "Fast Charge (45W)", voltage: "9,120 mV", wattage: "44.6 W", temp: "36.2 °C", health: "98%", status: "Super Fast Charging", bar: "w-[88%]" },
  { id: "balanced", label: "Balanced (18W)", voltage: "5,240 mV", wattage: "17.8 W", temp: "31.4 °C", health: "98%", status: "Optimal Thermal Curve", bar: "w-[62%]" },
  { id: "saver", label: "Battery Saver", voltage: "3,980 mV", wattage: "Idle", temp: "27.8 °C", health: "98%", status: "Background Apps Paused", bar: "w-[38%]" },
] as const;

const phrases = [
  {
    id: "hello",
    english: "Hello, nice to meet you!",
    translations: {
      Hindi: { text: "नमस्ते, आपसे मिलकर अच्छा लगा!", phonetic: "Namaste, aapse milkar achha laga!" },
      Japanese: { text: "こんにちは、はじめまして！", phonetic: "Konnichiwa, hajimemashite!" },
      Spanish: { text: "¡Hola, mucho gusto!", phonetic: "Oh-lah, moo-choh goos-toh!" },
      French: { text: "Bonjour, ravi de vous rencontrer !", phonetic: "Bohn-zhoor, rah-vee duh voo rahn-kohn-tray!" },
      German: { text: "Hallo, schön Sie kennenzulernen!", phonetic: "Hah-loh, shuhn zee ken-nen-tsoo-ler-nen!" },
    },
  },
  {
    id: "station",
    english: "Where is the nearest station?",
    translations: {
      Hindi: { text: "सबसे नज़दीकी स्टेशन कहाँ है?", phonetic: "Sabse nazdeeki station kahaan hai?" },
      Japanese: { text: "一番近い駅はどこですか？", phonetic: "Ichiban chikai eki wa doko desu ka?" },
      Spanish: { text: "¿Dónde está la estación más cercana?", phonetic: "Dohn-deh es-tah lah es-tah-syohn mahs ser-kah-nah?" },
      French: { text: "Où est la station la plus proche ?", phonetic: "Oo eh lah stah-syohn lah ploo prosh?" },
      German: { text: "Wo ist die nächste Station?", phonetic: "Voh ist dee nekh-stuh shtah-tsyohn?" },
    },
  },
  {
    id: "build",
    english: "Let's build something great together.",
    translations: {
      Hindi: { text: "आइए मिलकर कुछ बेहतरीन बनाते हैं।", phonetic: "Aaiye milkar kuch behtareen banate hain." },
      Japanese: { text: "一緒に素晴らしいものを作りましょう。", phonetic: "Issho ni subarashii mono o tsukurimashou." },
      Spanish: { text: "Construyamos algo increíble juntos.", phonetic: "Kons-troo-yah-mos ahl-goh een-kreh-ee-bleh hoon-tos." },
      French: { text: "Construisons quelque chose de génial ensemble.", phonetic: "Kohn-stroo-ee-zohn kel-kuh shohz duh zhay-nyal ahn-sahm-bl." },
      German: { text: "Lass uns gemeinsam etwas Großartiges bauen.", phonetic: "Lahs oons geh-mine-zahm et-vahs grohs-ahr-ti-ges bow-en." },
    },
  },
] as const;

const languages = ["Hindi", "Japanese", "Spanish", "French", "German"] as const;

/**
 * Interactive mini-demos of GR Studio Creator's shipped Google Play apps.
 */
export function InteractiveAppLab() {
  const [tab, setTab] = useState<TabId>("kidlearn");

  // KidLearn state
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [xp, setXp] = useState(120);

  // Lumora state
  const [lumoraId, setLumoraId] = useState<string>("fast");

  // TalkBridge state
  const [phraseId, setPhraseId] = useState<string>("hello");
  const [lang, setLang] = useState<(typeof languages)[number]>("Japanese");

  const currentQuestion = quizQuestions[qIndex];
  const currentLumora = lumoraModes.find((m) => m.id === lumoraId) ?? lumoraModes[0];
  const currentPhrase = phrases.find((p) => p.id === phraseId) ?? phrases[0];
  const translated = currentPhrase.translations[lang];

  function handleAnswer(option: string) {
    if (selectedOpt) return;
    trackEvent("product_demo_used", { app: "kidlearn" }, { onceKey: "demo_kidlearn" });
    setSelectedOpt(option);
    if (option === currentQuestion.answer) setXp((prev) => prev + 25);
  }

  function nextQuestion() {
    setSelectedOpt(null);
    setQIndex((prev) => (prev + 1) % quizQuestions.length);
  }

  return (
    <div className="rounded-[28px] border border-[#E8EAF0]/12 bg-[#171B26]/85 p-6 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8 lg:p-10">
      {/* Top Tabs */}
      <div className="flex flex-col gap-4 border-b border-[#E8EAF0]/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-mono text-[11px] tracking-[0.16em] text-[#65D9E8] uppercase">
            Interactive App Lab
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-[-0.02em] text-[#E8EAF0]">
            Try our apps live in your browser
          </h3>
        </div>

        <div role="tablist" aria-label="Interactive app demos" className="flex flex-wrap gap-2">
          {(
            [
              { id: "kidlearn", label: "KidLearn Quiz" },
              { id: "lumora", label: "Lumora Telemetry" },
              { id: "talkbridge", label: "TalkBridge AI" },
            ] as const
          ).map((item) => {
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(item.id)}
                className={cn(
                  "min-h-10 rounded-full border px-4 py-1.5 font-mono text-xs uppercase transition-all",
                  active
                    ? "border-[#555BFF] bg-[#555BFF]/20 text-white shadow-[0_0_18px_rgba(85,91,255,0.28)]"
                    : "border-[#E8EAF0]/12 bg-[#080A0F]/65 text-[#E8EAF0]/70 hover:border-[#65D9E8]/45 hover:text-white",
                )}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-8">
        {tab === "kidlearn" && (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/90 p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#65D9E8] uppercase">Maths Adventure</span>
                <span className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-3 py-1 font-mono text-xs text-[#65D9E8]">
                  {xp} XP
                </span>
              </div>

              <p className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white">
                {currentQuestion.prompt}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {currentQuestion.options.map((opt) => {
                  const isCorrect = opt === currentQuestion.answer;
                  const isPicked = selectedOpt === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => handleAnswer(opt)}
                      className={cn(
                        "min-h-12 rounded-xl border font-display text-lg font-bold transition-all",
                        !selectedOpt && "border-[#E8EAF0]/15 bg-[#171B26] text-white hover:border-[#555BFF]",
                        selectedOpt && isCorrect && "border-emerald-400 bg-emerald-500/20 text-emerald-200",
                        selectedOpt && isPicked && !isCorrect && "border-rose-400 bg-rose-500/20 text-rose-200",
                        selectedOpt && !isPicked && !isCorrect && "border-[#E8EAF0]/10 bg-[#171B26]/50 text-[#E8EAF0]/40",
                      )}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOpt && (
                <div className="mt-5 flex items-center justify-between border-t border-[#E8EAF0]/10 pt-4">
                  <p className="text-sm text-[#E8EAF0]/80">
                    {selectedOpt === currentQuestion.answer
                      ? "Correct! +25 XP earned."
                      : `Nice try — the answer is ${currentQuestion.answer}.`}
                  </p>
                  <button
                    type="button"
                    onClick={nextQuestion}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#555BFF] px-4 py-1.5 font-mono text-xs text-white hover:bg-[#6469ff]"
                  >
                    <span>Next</span>
                    <Icon name="arrow-right" size={14} />
                  </button>
                </div>
              )}
            </div>

            <div>
              <span className="rounded-full border border-[#65D9E8]/35 bg-[#65D9E8]/10 px-3 py-1 font-mono text-[11px] text-[#65D9E8] uppercase">
                Live on Google Play
              </span>
              <h4 className="mt-4 font-display text-2xl font-bold text-[#E8EAF0]">KidLearn — Learn. Play. Grow.</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/75">
                Interactive Maths, English, Science, Geography, 5 languages, and brain games built for ages 4–10 with a 100% child-safe experience.
              </p>
              <Link
                href="/products/kidlearn"
                className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-[#65D9E8] hover:text-white"
              >
                <span>Explore KidLearn</span>
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        )}

        {tab === "lumora" && (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/90 p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs text-[#A477FF] uppercase">{currentLumora.status}</span>
                <div className="flex flex-wrap gap-1.5">
                  {lumoraModes.map((mode) => (
                    <button
                      key={mode.id}
                      type="button"
                      onClick={() => setLumoraId(mode.id)}
                      className={cn(
                        "rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
                        lumoraId === mode.id
                          ? "border-[#A477FF] bg-[#A477FF]/20 text-white"
                          : "border-[#E8EAF0]/12 bg-[#171B26] text-[#E8EAF0]/65 hover:text-white",
                      )}
                    >
                      {mode.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 h-2.5 w-full overflow-hidden rounded-full bg-[#171B26]">
                <div className={cn("h-full rounded-full bg-gradient-to-r from-[#555BFF] to-[#65D9E8] transition-all duration-500", currentLumora.bar)} />
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  { label: "Voltage", value: currentLumora.voltage },
                  { label: "Wattage", value: currentLumora.wattage },
                  { label: "Thermal", value: currentLumora.temp },
                  { label: "Health", value: currentLumora.health },
                ].map((metric) => (
                  <div key={metric.label} className="rounded-xl border border-[#E8EAF0]/10 bg-[#171B26]/80 p-3">
                    <dt className="font-mono text-[10px] text-[#E8EAF0]/55 uppercase">{metric.label}</dt>
                    <dd className="mt-1 font-display text-lg font-bold text-white">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <span className="rounded-full border border-[#A477FF]/35 bg-[#A477FF]/10 px-3 py-1 font-mono text-[11px] text-[#A477FF] uppercase">
                Closed Testing Beta
              </span>
              <h4 className="mt-4 font-display text-2xl font-bold text-[#E8EAF0]">Lumora Battery Telemetry</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/75">
                Real-time charging speed, voltage &amp; thermal diagnostics, per-app power usage analytics, and customizable charging animations.
              </p>
              <Link
                href="/products/lumora#beta-access"
                className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-[#65D9E8] hover:text-white"
              >
                <span>Join Lumora Beta Track</span>
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        )}

        {tab === "talkbridge" && (
          <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
            <div className="rounded-2xl border border-[#E8EAF0]/10 bg-[#080A0F]/90 p-6">
              <div className="flex flex-wrap gap-2">
                {phrases.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPhraseId(p.id)}
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs transition-colors",
                      phraseId === p.id
                        ? "border-[#555BFF] bg-[#555BFF]/20 text-white"
                        : "border-[#E8EAF0]/12 bg-[#171B26] text-[#E8EAF0]/70 hover:text-white",
                    )}
                  >
                    {p.english}
                  </button>
                ))}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {languages.map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className={cn(
                      "rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors",
                      lang === l
                        ? "border-[#65D9E8]/60 bg-[#65D9E8]/15 text-[#65D9E8]"
                        : "border-[#E8EAF0]/10 bg-[#171B26]/60 text-[#E8EAF0]/60 hover:text-white",
                    )}
                  >
                    {l}
                  </button>
                ))}
              </div>

              <div className="mt-5 rounded-xl border border-[#E8EAF0]/10 bg-[#171B26]/80 p-4">
                <p className="font-mono text-[10px] text-[#65D9E8] uppercase">On-Device Output ({lang})</p>
                <p className="mt-2 font-display text-2xl font-bold text-white">{translated.text}</p>
                <p className="mt-1 font-mono text-xs text-[#E8EAF0]/60">{translated.phonetic}</p>
              </div>
            </div>

            <div>
              <span className="rounded-full border border-[#A477FF]/35 bg-[#A477FF]/10 px-3 py-1 font-mono text-[11px] text-[#A477FF] uppercase">
                100% On-Device Whisper AI
              </span>
              <h4 className="mt-4 font-display text-2xl font-bold text-[#E8EAF0]">TalkBridge Speech Translator</h4>
              <p className="mt-2 text-sm leading-relaxed text-[#E8EAF0]/75">
                Offline-capable neural speech-to-speech and camera photo translation across 100+ languages with zero cloud data uploads.
              </p>
              <Link
                href="/products/talkbridge#beta-access"
                className="mt-5 inline-flex items-center gap-2 font-mono text-xs text-[#65D9E8] hover:text-white"
              >
                <span>Join TalkBridge Beta Track</span>
                <Icon name="arrow-right" size={14} />
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
