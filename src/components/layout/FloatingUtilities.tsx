"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MessageSquare, X, Send, ArrowUp, ArrowUpRight, Sparkles } from "lucide-react";
import { SITE_INFO } from "@/data/site";
import { SERVICES } from "@/data/services";

interface ChatMessage {
  role: "assistant" | "user";
  text: string;
  links?: { label: string; href: string }[];
}

const SUGGESTED_PROMPTS = [
  "Which service fits a dental or healthcare clinic?",
  "How do you support UAE company formation?",
  "Do you build custom Next.js or WordPress sites?",
  "How can I estimate my project budget?",
];

function getAssistantReply(query: string): ChatMessage {
  const q = query.toLowerCase();
  if (q.includes("dental") || q.includes("health") || q.includes("ndis") || q.includes("clinic")) {
    return {
      role: "assistant",
      text: "For dental, healthcare, and NDIS providers, we typically pair Local SEO, high-intent Google Ads, and WCAG-accessible booking websites.",
      links: [
        { label: "Healthcare & Dental Industries", href: "/industries" },
        { label: "Search Engine Optimisation", href: "/services/seo" },
      ],
    };
  }
  if (q.includes("uae") || q.includes("dubai") || q.includes("formation")) {
    return {
      role: "assistant",
      text: "Our UAE Company Formation advisory covers Mainland vs. Free Zone selection, licensing guidance, and a turnkey corporate website & brand launchpad.",
      links: [
        { label: "UAE Company Formation", href: "/services/uae-company-formation" },
        { label: "Book a Consultation", href: "/book-consultation" },
      ],
    };
  }
  if (q.includes("web") || q.includes("next") || q.includes("wordpress") || q.includes("app")) {
    return {
      role: "assistant",
      text: "We engineer both sub-second Next.js web applications and clean custom/headless WordPress sites, plus Flutter & React Native mobile apps.",
      links: [
        { label: "Website Development", href: "/services/website-development" },
        { label: "App Development", href: "/services/app-development" },
      ],
    };
  }
  if (q.includes("price") || q.includes("cost") || q.includes("budget") || q.includes("estimate")) {
    return {
      role: "assistant",
      text: "You can generate an indicative, non-binding scope and budget range right now using our interactive Project Estimator or Growth Calculator.",
      links: [
        { label: "Open Project Estimator", href: "/tools/project-estimator" },
        { label: "Growth Calculator", href: "/tools/growth-calculator" },
      ],
    };
  }
  const matchedService = SERVICES.find((s) => q.includes(s.shortTitle.toLowerCase()));
  if (matchedService) {
    return {
      role: "assistant",
      text: `${matchedService.title}: ${matchedService.summary}`,
      links: [
        { label: `Explore ${matchedService.shortTitle}`, href: `/services/${matchedService.slug}` },
        { label: "Get a Quote", href: "/get-a-quote" },
      ],
    };
  }
  return {
    role: "assistant",
    text: "I'm Junoxen's demonstration assistant. I can guide you to our 13 services across Digital Marketing, Web & App Engineering, Virtual Admin, and UAE Formation—or connect you via WhatsApp (+91 79893 30153).",
    links: [
      { label: "Explore All Services", href: "/services" },
      { label: "Book Free Consultation", href: "/book-consultation" },
    ],
  };
}

export function FloatingUtilities() {
  const [showTop, setShowTop] = useState(false);
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      text: "Welcome to Junoxen (Demo Assistant). Ask about our services, regional capabilities (IN / AU / UAE), or interactive tools.",
    },
  ]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSend = (textToSend?: string) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed) return;
    const reply = getAssistantReply(trimmed);
    setMessages((prev) => [...prev, { role: "user", text: trimmed }, reply]);
    if (!textToSend) setInput("");
  };

  return (
    <>
      {/* Stacked Bottom-Right Controls (non-overlapping) */}
      <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll back to top"
            className="w-11 h-11 rounded-full bg-[#071b33] text-white border border-white/20 shadow-lg flex items-center justify-center hover:bg-[#0b5cab] transition-colors"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => setAssistantOpen((p) => !p)}
          aria-label="Open Junoxen demonstration assistant"
          aria-expanded={assistantOpen}
          className="h-11 px-4 rounded-full bg-[#071b33] text-white border border-[#38bdf8]/40 shadow-xl flex items-center gap-2 text-xs font-semibold hover:bg-[#0b5cab] transition-colors"
        >
          <Sparkles className="w-4 h-4 text-[#38bdf8]" />
          <span className="hidden sm:inline">Junoxen Assistant</span>
        </button>

        {/* Original WhatsApp Floating Contact Button */}
        <a
          href={SITE_INFO.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Junoxen on WhatsApp (+91 79893 30153)"
          className="whatsapp_float whatsapp-floating-button w-13 h-13 rounded-full bg-[#25D366] text-white shadow-xl shadow-[#25D366]/30 flex items-center justify-center hover:scale-105 active:scale-95 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <svg
            viewBox="0 0 32 32"
            className="w-7 h-7 fill-current"
            aria-hidden="true"
          >
            <path d="M16.002 2.667C8.64 2.667 2.667 8.64 2.667 16c0 2.356.615 4.656 1.784 6.685L2.56 29.333l6.827-1.79A13.28 13.28 0 0 0 16.002 29.333C23.363 29.333 29.333 23.36 29.333 16S23.363 2.667 16.002 2.667zm7.768 18.88c-.325.915-1.894 1.752-2.62 1.858-.675.1-1.529.142-2.467-.156-.569-.18-1.298-.42-2.231-.823-3.924-1.694-6.486-5.645-6.682-5.907-.196-.262-1.594-2.12-1.594-4.044 0-1.924 1.008-2.87 1.366-3.262.358-.391.781-.489 1.041-.489.26 0 .521.003.749.014.24.012.562-.091.879.671.325.782 1.106 2.706 1.204 2.902.098.195.163.423.033.685-.13.261-.195.423-.391.652-.195.228-.411.509-.586.684-.196.196-.4.409-.172.8.228.391 1.014 1.673 2.177 2.71 1.497 1.335 2.76 1.749 3.15 1.945.391.195.619.163.847-.098.228-.261.976-1.14 1.237-1.531.26-.391.521-.326.879-.195.358.13 2.279 1.075 2.67 1.27.391.196.651.294.749.457.098.163.098.944-.228 1.858z" />
          </svg>
        </a>
      </div>

      {/* Demonstration Assistant Panel */}
      <AnimatePresence>
        {assistantOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-label="Junoxen Digital Assistant"
            className="fixed bottom-24 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-sm rounded-3xl border border-slate-200 bg-white shadow-2xl overflow-hidden"
          >
            <div className="bg-[#071b33] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MessageSquare className="w-4 h-4 text-[#38bdf8]" />
                <div>
                  <p className="text-sm font-semibold">Junoxen Assistant</p>
                  <p className="text-[11px] text-[#38bdf8]">Local Demo Guide</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAssistantOpen(false)}
                aria-label="Close assistant"
                className="p-1.5 rounded-full hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 max-h-72 overflow-y-auto space-y-3 bg-[#f8fbff]">
              {messages.map((m, idx) => (
                <div
                  key={idx}
                  className={`flex flex-col ${
                    m.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed max-w-[88%] ${
                      m.role === "user"
                        ? "bg-[#0b5cab] text-white"
                        : "bg-white border border-slate-200 text-[#071b33]"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.links && (
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {m.links.map((lnk) => (
                        <Link
                          key={lnk.href}
                          href={lnk.href}
                          onClick={() => setAssistantOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#eef7ff] border border-[#dbeafe] px-2.5 py-1 text-[11px] font-medium text-[#0b5cab] hover:bg-[#0b5cab] hover:text-white transition-colors"
                        >
                          {lnk.label}
                          <ArrowUpRight className="w-3 h-3" />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Suggested Prompts */}
            <div className="px-4 py-2 border-t border-slate-100 bg-white flex gap-1.5 overflow-x-auto">
              {SUGGESTED_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleSend(prompt)}
                  className="shrink-0 rounded-full border border-slate-200 px-2.5 py-1 text-[11px] text-slate-600 hover:border-[#0b5cab] hover:text-[#0b5cab]"
                >
                  {prompt}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 border-t border-slate-200 bg-white flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about SEO, Web, UAE..."
                aria-label="Ask Junoxen assistant"
                className="flex-1 rounded-full border border-slate-200 px-3.5 py-2 text-xs text-[#071b33] focus:outline-none focus:border-[#0b5cab]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-9 h-9 rounded-full bg-[#0b5cab] text-white flex items-center justify-center hover:bg-[#071b33] transition-colors"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
