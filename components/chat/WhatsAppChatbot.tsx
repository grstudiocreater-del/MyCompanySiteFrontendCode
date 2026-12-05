"use client";

import { useEffect, useRef, useState } from "react";
import { brand } from "@/lib/brand";
import { Icon } from "@/components/ui/Icon";

const QUICK_TOPICS = [
  "Website / Web App",
  "Mobile App",
  "Custom Software",
  "Product Support",
] as const;

const GREETING_STORAGE_KEY = "gr_chat_prompt_dismissed";

type ChatMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
};

function WhatsAppIcon({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.78 14.08c-.24.68-1.41 1.3-1.95 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.19-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2 .89 2.15.07.14.12.31.02.5-.1.19-.15.31-.29.48-.15.17-.31.38-.44.51-.15.15-.3.31-.13.6.17.29.76 1.26 1.64 2.04 1.13 1.01 2.08 1.32 2.38 1.47.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.22.55.34.07.12.07.7-.17 1.38Z" />
    </svg>
  );
}

/**
 * Floating WhatsApp assistant widget.
 * Greets visitors on arrival, collects their topic and message,
 * and opens a pre-filled WhatsApp chat directly to brand.whatsappNumber.
 */
export function WhatsAppChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>("");
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "bot",
      text: `Hi! Welcome to ${brand.shortName}. What are you looking for today? Pick a topic or write your message below.`,
    },
  ]);

  const inputRef = useRef<HTMLTextAreaElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(GREETING_STORAGE_KEY) === "1") return;
    } catch {
      // Ignore storage access errors in restricted contexts.
    }

    const timer = window.setTimeout(() => {
      setShowPrompt(true);
    }, 1500);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
      inputRef.current?.focus();
    }
  }, [isOpen, messages.length]);

  const closeChat = () => {
    setIsOpen(false);
    requestAnimationFrame(() => launcherRef.current?.focus());
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeChat();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const dismissPrompt = () => {
    setShowPrompt(false);
    try {
      sessionStorage.setItem(GREETING_STORAGE_KEY, "1");
    } catch {
      // Ignore storage access errors.
    }
  };

  const openChat = () => {
    dismissPrompt();
    setIsOpen(true);
  };

  const handleTopicSelect = (topic: string) => {
    const nextTopic = selectedTopic === topic ? "" : topic;
    setSelectedTopic(nextTopic);
    if (nextTopic) {
      setMessages((prev) => {
        const withoutOldTopic = prev.filter((m) => m.id !== "topic-bot" && m.id !== "topic-user");
        return [
          ...withoutOldTopic,
          { id: "topic-user", sender: "user", text: nextTopic },
          {
            id: "topic-bot",
            sender: "bot",
            text: `Got it — ${nextTopic}. Tell me a little about what you need and I'll send it straight to our WhatsApp!`,
          },
        ];
      });
    }
    inputRef.current?.focus();
  };

  const buildWhatsAppUrl = (userMessage: string) => {
    const lines = [
      `Hi ${brand.shortName}!`,
      selectedTopic ? `Topic: ${selectedTopic}` : null,
      name.trim() ? `Name: ${name.trim()}` : null,
      `Message: ${userMessage}`,
      typeof window !== "undefined" ? `Page: ${window.location.pathname}` : null,
    ].filter(Boolean);

    return `https://wa.me/${brand.whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = message.trim();
    if (!trimmed) return;

    const url = buildWhatsAppUrl(trimmed);
    setLastWhatsAppUrl(url);
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, sender: "user", text: trimmed },
      {
        id: `bot-${Date.now() + 1}`,
        sender: "bot",
        text: "Opening WhatsApp with your message! If it didn't open automatically, tap the link below.",
      },
    ]);
    setMessage("");
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col items-end gap-3 sm:right-6 sm:bottom-6">
      {/* Chat Panel */}
      {isOpen && (
        <section
          aria-label="WhatsApp Chat Assistant"
          className="flex w-[calc(100vw-2rem)] max-w-[370px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#121217]/95 shadow-2xl shadow-black/60 backdrop-blur-lg animate-rise"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#181822] to-[#141824] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="relative flex size-9 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400 ring-1 ring-emerald-500/30">
                <WhatsAppIcon size={18} />
                <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-[#121217]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white">{brand.shortName}</p>
                <p className="text-[11px] text-emerald-400">Chat directly on WhatsApp</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeChat}
              aria-label="Close chat"
              className="grid size-10 place-items-center rounded-lg text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon name="close" size={18} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex max-h-72 flex-col gap-2.5 overflow-y-auto px-4 py-3.5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed select-text ${
                  msg.sender === "bot"
                    ? "self-start rounded-tl-sm border border-white/10 bg-[#1a1a24] text-zinc-200"
                    : "self-end rounded-tr-sm bg-[#3b3bf5] text-white"
                }`}
              >
                {msg.text}
              </div>
            ))}

            {/* Quick topic chips */}
            <div className="mt-1 flex flex-wrap gap-2">
              {QUICK_TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicSelect(topic)}
                    className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-all ${
                      active
                        ? "border-indigo-400 bg-indigo-500/20 text-indigo-200"
                        : "border-white/10 bg-white/[0.04] text-zinc-300 hover:border-white/25 hover:bg-white/[0.08]"
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>

            {lastWhatsAppUrl && (
              <a
                href={lastWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1 inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/15 px-3 py-2 text-xs font-semibold text-emerald-300 transition-colors hover:bg-emerald-500/25"
              >
                <WhatsAppIcon size={15} />
                Open WhatsApp Chat
                <Icon name="arrow-up-right" size={14} />
              </a>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="border-t border-white/10 bg-[#0e0e13] p-3">
            <input
              id="whatsapp-chat-name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name (optional)"
              aria-label="Your name"
              className="mb-2 w-full rounded-xl border border-white/10 bg-[#181820] px-3 py-2 text-xs text-white placeholder-zinc-500 transition-colors focus:border-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 select-text"
            />
            <div className="flex items-end gap-2">
              <textarea
                id="whatsapp-chat-message"
                name="message"
                ref={inputRef}
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    if (message.trim()) {
                      handleSend(e);
                    }
                  }
                }}
                placeholder="Write what you want..."
                aria-label="Your message"
                required
                className="min-h-[42px] flex-1 resize-none rounded-xl border border-white/10 bg-[#181820] px-3 py-2 text-[13px] text-white placeholder-zinc-500 transition-colors focus:border-indigo-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400/70 select-text"
              />
              <button
                type="submit"
                disabled={!message.trim()}
                aria-label="Send to WhatsApp"
                className="inline-flex h-[42px] shrink-0 items-center justify-center gap-1.5 rounded-xl bg-emerald-500 px-3.5 text-xs font-semibold text-zinc-950 transition-all hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <WhatsAppIcon size={16} />
                Send
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Auto-greeting bubble (desktop/tablet only to avoid overlapping mobile hero copy) */}
      {!isOpen && showPrompt && (
        <div className="hidden max-w-[260px] items-start gap-2 rounded-2xl border border-white/15 bg-[#121217]/95 px-3.5 py-2.5 shadow-xl shadow-black/50 backdrop-blur-xl animate-rise sm:flex">
          <button
            type="button"
            onClick={openChat}
            className="text-left text-xs leading-relaxed text-zinc-200 hover:text-white"
          >
            <span className="font-semibold text-white">Hi! Need anything?</span>
            <span className="mt-0.5 block text-zinc-400">
              Tell us what you want &amp; chat on WhatsApp.
            </span>
          </button>
          <button
            type="button"
            onClick={dismissPrompt}
            aria-label="Dismiss greeting"
            className="grid size-11 shrink-0 place-items-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-zinc-200"
          >
            <Icon name="close" size={14} />
          </button>
        </div>
      )}

      {/* Floating Launcher Button */}
      <button
        ref={launcherRef}
        type="button"
        onClick={() => (isOpen ? closeChat() : openChat())}
        aria-label={isOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
        aria-expanded={isOpen}
        className={`group relative flex size-14 items-center justify-center rounded-full ring-1 transition-all duration-200 hover:-translate-y-0.5 hover:scale-105 active:scale-95 ${
          isOpen
            ? "bg-[#1a1a24] text-zinc-200 ring-white/20 shadow-xl shadow-black/60 hover:bg-[#242432] hover:text-white"
            : "bg-gradient-to-br from-[#25D366] via-[#20BD5A] to-[#128C7E] text-white ring-white/25 shadow-[0_10px_30px_-5px_rgba(37,211,102,0.55)] hover:shadow-[0_14px_34px_-4px_rgba(37,211,102,0.75)]"
        }`}
      >
        {isOpen ? <Icon name="close" size={22} /> : <WhatsAppIcon size={27} />}
        {!isOpen && (
          <span className="absolute -top-0.5 -right-0.5 flex size-3.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-75" />
            <span className="relative inline-flex size-3.5 rounded-full bg-emerald-300 ring-2 ring-[#09090b]" />
          </span>
        )}
      </button>
    </div>
  );
}
