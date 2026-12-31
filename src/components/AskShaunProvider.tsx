"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import Link from "next/link";
import { ArrowUpRight, MessageSquareText, Send, ShieldCheck, X } from "lucide-react";
import {
  ASK_SUGGESTION_CHIPS,
  CURATED_QA_INDEX,
  HONEST_FALLBACK,
  matchCuratedAnswer,
  type CitationLink,
} from "@/lib/askIndex";

type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  citations?: CitationLink[];
  grounded?: boolean;
};

type AskShaunContextValue = {
  openAsk: (initialQuery?: string, projectSlug?: string) => void;
};

const AskShaunContext = createContext<AskShaunContextValue>({
  openAsk: () => {},
});

export function useAskShaun() {
  return useContext(AskShaunContext);
}

export default function AskShaunProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Ask anything covered in Shaun's case studies, stack, or Hiring Manager FAQ. Every answer links to a documented source. Questions outside this index return an honest fallback with Shaun's email.",
      grounded: true,
      citations: [
        { label: "ASA Case Study", href: "/projects/asa-snowflake-dbt" },
        { label: "NAAAP Case Study", href: "/projects/naaap-boston-dw" },
        { label: "Hiring Manager FAQ", href: "/#faq" },
      ],
    },
  ]);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const endRef = useRef<HTMLDivElement | null>(null);

  const submitQuery = useCallback((rawQuery: string, projectSlug?: string) => {
    const trimmed = rawQuery.trim();
    if (!trimmed) return;

    const matched = matchCuratedAnswer(trimmed, projectSlug);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}-${Math.random()}`,
      role: "user",
      text: trimmed,
    };
    const replyMsg: ChatMessage = matched
      ? {
          id: `a-${Date.now()}-${Math.random()}`,
          role: "assistant",
          text: matched.answer,
          citations: matched.citations,
          grounded: true,
        }
      : {
          id: `a-${Date.now()}-${Math.random()}`,
          role: "assistant",
          text: HONEST_FALLBACK.answer,
          citations: HONEST_FALLBACK.citations,
          grounded: false,
        };

    setMessages((prev) => [...prev, userMsg, replyMsg]);
  }, []);

  const openAsk = useCallback(
    (initialQuery?: string, projectSlug?: string) => {
      if (typeof document !== "undefined") {
        lastFocusedRef.current = document.activeElement as HTMLElement | null;
      }
      setIsOpen(true);
      if (initialQuery && initialQuery.trim()) {
        submitQuery(initialQuery, projectSlug);
        setInput("");
      }
    },
    [submitQuery]
  );

  const closeAsk = useCallback(() => {
    setIsOpen(false);
    lastFocusedRef.current?.focus();
  }, []);

  // Scroll to newest message
  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: "auto" });
    }
  }, [messages, isOpen]);

  // Focus input + Escape + focus trap inside dialog
  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeAsk();
        return;
      }
      if (e.key === "Tab" && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeAsk]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    submitQuery(input);
    setInput("");
  };

  return (
    <AskShaunContext.Provider value={{ openAsk }}>
      {children}

      {/* Floating bottom-right Ask button */}
      <button
        type="button"
        onClick={() => openAsk()}
        aria-label="Open citation-gated Ask dialog"
        className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-zinc-950 px-4 py-2.5 text-xs font-bold text-white shadow-xl transition-transform hover:scale-[1.02] hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-cyan-500 motion-reduce:transition-none dark:bg-cyan-500 dark:text-zinc-950 dark:hover:bg-cyan-400 sm:right-6 sm:bottom-6"
      >
        <MessageSquareText size={15} />
        <span>Ask about my work</span>
      </button>

      {/* Accessible Dialog Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-zinc-950/60 p-3 backdrop-blur-xs sm:items-center sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeAsk();
          }}
        >
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="ask-dialog-title"
            className="flex max-h-[85vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-950"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-zinc-800">
              <div>
                <div className="flex items-center gap-2">
                  <ShieldCheck size={16} className="text-cyan-600 dark:text-cyan-400" />
                  <h2
                    id="ask-dialog-title"
                    className="text-sm font-extrabold text-zinc-900 dark:text-zinc-100"
                  >
                    Ask Shaun&apos;s Work (Citation-Gated)
                  </h2>
                </div>
                <p className="mt-0.5 font-mono text-[10.5px] text-zinc-500 dark:text-zinc-400">
                  {CURATED_QA_INDEX.length} curated Q&amp;As · zero LLM generation · Esc to close
                </p>
              </div>
              <button
                type="button"
                onClick={closeAsk}
                aria-label="Close Ask dialog"
                className="rounded-lg p-1.5 text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
              >
                <X size={18} />
              </button>
            </div>

            {/* Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 border-b border-zinc-100 bg-zinc-50/80 px-4 py-2.5 dark:border-zinc-800/80 dark:bg-zinc-900/50">
              {ASK_SUGGESTION_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => submitQuery(chip)}
                  className="rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-[11px] font-semibold text-zinc-700 transition-colors hover:border-cyan-500/50 hover:text-cyan-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:text-cyan-400"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Conversation Stream */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.role === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                      msg.role === "user"
                        ? "bg-cyan-600 font-semibold text-white dark:bg-cyan-500"
                        : "border border-zinc-200 bg-zinc-50 text-zinc-800 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                    }`}
                  >
                    <p>{msg.text}</p>
                    {msg.citations && msg.citations.length > 0 && (
                      <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-zinc-200/80 pt-2 dark:border-zinc-800">
                        {msg.citations.map((cite) => {
                          const external =
                            cite.href.startsWith("http") || cite.href.startsWith("mailto:");
                          return external ? (
                            <a
                              key={cite.href}
                              href={cite.href}
                              target={cite.href.startsWith("http") ? "_blank" : undefined}
                              rel={cite.href.startsWith("http") ? "noopener noreferrer" : undefined}
                              className="inline-flex items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-cyan-700 hover:bg-cyan-500/20 dark:text-cyan-300"
                            >
                              <span>{cite.label}</span>
                              <ArrowUpRight size={11} />
                            </a>
                          ) : (
                            <Link
                              key={cite.href}
                              href={cite.href}
                              onClick={closeAsk}
                              className="inline-flex items-center gap-1 rounded-md border border-cyan-500/30 bg-cyan-500/10 px-2 py-0.5 font-mono text-[10.5px] font-semibold text-cyan-700 hover:bg-cyan-500/20 dark:text-cyan-300"
                            >
                              <span>{cite.label}</span>
                              <ArrowUpRight size={11} />
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-center gap-2 border-t border-zinc-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-950"
            >
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Snowflake, dbt, NAAAP, SentinelDesk, work auth..."
                aria-label="Ask a question about Shaun's work"
                className="min-w-0 flex-1 rounded-xl border border-zinc-300 bg-zinc-50 px-3.5 py-2 text-xs text-zinc-900 placeholder:text-zinc-400 focus:border-cyan-500 focus:outline-none dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 sm:text-sm"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-cyan-600 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-cyan-500 dark:bg-cyan-500 dark:hover:bg-cyan-400"
              >
                <Send size={14} />
                <span>Ask</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </AskShaunContext.Provider>
  );
}
