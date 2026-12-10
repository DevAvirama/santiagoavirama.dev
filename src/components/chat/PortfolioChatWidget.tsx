"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  BookOpenIcon,
  ChevronDownIcon,
  Loader2Icon,
  MessageSquareTextIcon,
  RotateCcwIcon,
  SendIcon,
  TerminalIcon,
  XIcon,
} from "lucide-react";

interface SourceItem {
  doc_title: string;
  section: string;
  source: string;
  score: number;
}

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: SourceItem[];
}

type AbortReason = "timeout" | "closed" | "superseded" | null;

const RAG_API_URL = (
  process.env.NEXT_PUBLIC_RAG_API_URL ||
  "https://portafolio-rag-api-bnoa42plpq-uc.a.run.app"
).replace(/\/+$/, "");

const REQUEST_TIMEOUT_MS = 25_000;

const SUGGESTED_QUESTIONS = [
  "¿Qué arquitectura y base de datos usa PorciTech?",
  "¿Cuál fue el rol de Santiago en PorciTech y Doc-Scan?",
  "¿Qué formación tiene y está disponible para prácticas?",
];

export function PortfolioChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(
    null,
  );
  const [expandedSources, setExpandedSources] = useState<
    Record<string, boolean>
  >({});

  const inputId = useId();
  const abortRef = useRef<AbortController | null>(null);
  const abortReasonRef = useRef<AbortReason>(null);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  // Gestión de foco accesible al abrir y cerrar el panel
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, open]);

  // Abortar solo al desmontar el componente completo
  useEffect(() => {
    return () => {
      abortReasonRef.current = "closed";
      abortRef.current?.abort();
    };
  }, []);

  function closePanel() {
    if (abortRef.current) {
      abortReasonRef.current = "closed";
      abortRef.current.abort();
      abortRef.current = null;
      setLoading(false);
    }
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closePanel();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  async function sendQuestion(rawQuestion: string, appendUserMessage = true) {
    const question = rawQuestion.trim();
    if (question.length < 3 || loading) return;

    if (abortRef.current) {
      abortReasonRef.current = "superseded";
      abortRef.current.abort();
    }

    const controller = new AbortController();
    abortRef.current = controller;
    abortReasonRef.current = null;

    const timeoutId = window.setTimeout(() => {
      if (abortRef.current === controller) {
        abortReasonRef.current = "timeout";
        controller.abort();
      }
    }, REQUEST_TIMEOUT_MS);

    if (appendUserMessage) {
      setMessages((prev) => [
        ...prev,
        { id: `u-${Date.now()}`, role: "user", content: question },
      ]);
      setInput("");
    }

    setLoading(true);
    setError(null);
    setLastFailedQuestion(null);

    try {
      const response = await fetch(`${RAG_API_URL}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverDetail = "";
        try {
          const errBody = (await response.json()) as { detail?: unknown };
          if (typeof errBody.detail === "string") {
            serverDetail = errBody.detail;
          }
        } catch {
          // Ignorar fallo al parsear JSON de error
        }

        if (response.status === 429) {
          throw new Error(
            serverDetail ||
              "Demasiadas consultas seguidas. Espera unos segundos e intenta de nuevo.",
          );
        }
        throw new Error(
          serverDetail ||
            `El servicio RAG devolvió HTTP ${response.status}. Intenta nuevamente.`,
        );
      }

      const data = (await response.json()) as {
        answer?: string;
        sources?: SourceItem[];
      };

      const cleanAnswer = (data.answer || "").trim();
      if (!cleanAnswer) {
        throw new Error(
          "El asistente devolvió una respuesta vacía. Pulsa Reintentar.",
        );
      }

      if (abortRef.current !== controller) return;

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: "assistant",
          content: cleanAnswer,
          sources: Array.isArray(data.sources) ? data.sources : [],
        },
      ]);
    } catch (err) {
      if (abortRef.current !== controller) return;

      const isAbort = err instanceof DOMException && err.name === "AbortError";
      if (isAbort && abortReasonRef.current !== "timeout") {
        // Cierre voluntario del panel o reemplazo: silenciar sin mostrar falso timeout
        return;
      }

      setError(
        isAbort
          ? "La consulta tardó demasiado (posible arranque en frío de Cloud Run). Pulsa Reintentar."
          : err instanceof Error
            ? err.message
            : "No se pudo conectar con el asistente técnico.",
      );
      setLastFailedQuestion(question);
    } finally {
      window.clearTimeout(timeoutId);
      if (abortRef.current === controller) {
        abortRef.current = null;
        setLoading(false);
      }
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendQuestion(input, true);
  }

  function toggleSources(messageId: string) {
    setExpandedSources((prev) => ({ ...prev, [messageId]: !prev[messageId] }));
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6">
      {open ? (
        <section
          aria-label="Asistente técnico del portafolio"
          className="flex h-[32rem] w-[calc(100vw-2rem)] max-w-md flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950/95 shadow-2xl shadow-cyan-950/30 backdrop-blur-md"
        >
          {/* Header */}
          <header className="flex items-center justify-between border-b border-slate-800/80 bg-slate-900/70 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="inline-flex size-7 items-center justify-center rounded-md border border-cyan-500/30 bg-slate-950 text-cyan-400">
                <TerminalIcon className="size-3.5" />
              </span>
              <div>
                <p className="font-mono text-xs font-semibold text-slate-100">
                  rag<span className="text-cyan-400">@</span>santiagoavirama
                </p>
                <p className="font-mono text-[10px] text-slate-400">
                  Cloud Run · Gemini RAG · grounded
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={closePanel}
              aria-label="Cerrar asistente técnico"
              className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
            >
              <XIcon className="size-4" />
            </button>
          </header>

          {/* Messages */}
          <div
            role="log"
            aria-live="polite"
            aria-relevant="additions"
            aria-label="Historial de conversación"
            className="flex-1 space-y-3 overflow-y-auto px-4 py-3 text-xs leading-relaxed"
          >
            {messages.length === 0 ? (
              <div className="space-y-3">
                <div className="rounded-lg border border-slate-800/80 bg-slate-900/50 p-3 text-slate-300">
                  Pregunta sobre mi experiencia, arquitectura de{" "}
                  <span className="font-mono text-cyan-300">PorciTech</span>,{" "}
                  <span className="font-mono text-cyan-300">Doc-Scan</span>,
                  stack o disponibilidad para prácticas.
                </div>
                <div className="space-y-1.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
                    Consultas sugeridas
                  </p>
                  {SUGGESTED_QUESTIONS.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuestion(q, true)}
                      disabled={loading}
                      className="block w-full rounded-lg border border-slate-800 bg-slate-900/40 px-3 py-2 text-left text-slate-300 transition-colors hover:border-cyan-500/50 hover:bg-slate-900 hover:text-cyan-200 disabled:opacity-50"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                const isExpanded = Boolean(expandedSources[msg.id]);
                const sourcesListId = `sources-${msg.id}`;
                return (
                  <div
                    key={msg.id}
                    className={
                      msg.role === "user"
                        ? "ml-8 rounded-lg border border-cyan-500/30 bg-cyan-950/30 px-3 py-2 text-slate-100"
                        : "mr-4 space-y-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2.5 text-slate-200"
                    }
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    {msg.role === "assistant" &&
                      msg.sources &&
                      msg.sources.length > 0 && (
                        <div className="border-t border-slate-800/80 pt-2">
                          <button
                            type="button"
                            aria-expanded={isExpanded}
                            aria-controls={sourcesListId}
                            onClick={() => toggleSources(msg.id)}
                            className="inline-flex items-center gap-1.5 font-mono text-[10px] text-cyan-400 transition-colors hover:text-cyan-300"
                          >
                            <BookOpenIcon className="size-3" />
                            <span>
                              Fuentes citadas ({msg.sources.length})
                            </span>
                            <ChevronDownIcon
                              className={`size-3 transition-transform ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>
                          {isExpanded && (
                            <ul
                              id={sourcesListId}
                              className="mt-1.5 space-y-1 font-mono text-[10px] text-slate-400"
                            >
                              {msg.sources.map((src, idx) => (
                                <li
                                  key={`${msg.id}-${idx}`}
                                  className="flex items-center justify-between gap-2 rounded bg-slate-950/70 px-2 py-1"
                                >
                                  <span className="truncate">
                                    {src.section} ({src.source})
                                  </span>
                                  <span className="shrink-0 text-cyan-400">
                                    {Math.round(src.score * 100)}%
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                  </div>
                );
              })
            )}

            {loading && (
              <div
                role="status"
                aria-live="polite"
                className="mr-8 flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/50 px-3 py-2 font-mono text-[11px] text-cyan-300"
              >
                <Loader2Icon className="size-3.5 animate-spin" />
                <span>Consultando índice RAG en Cloud Run...</span>
              </div>
            )}

            {error && (
              <div
                role="alert"
                className="space-y-2 rounded-lg border border-amber-500/40 bg-amber-950/20 px-3 py-2 text-amber-200"
              >
                <p>{error}</p>
                {lastFailedQuestion && (
                  <button
                    type="button"
                    onClick={() => void sendQuestion(lastFailedQuestion, false)}
                    className="inline-flex items-center gap-1.5 rounded-md border border-amber-400/40 bg-amber-950/50 px-2.5 py-1 font-mono text-[11px] text-amber-200 transition-colors hover:bg-amber-900/50"
                  >
                    <RotateCcwIcon className="size-3" />
                    <span>Reintentar</span>
                  </button>
                )}
              </div>
            )}

            <div ref={scrollEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-slate-800/80 bg-slate-900/60 p-3"
          >
            <label htmlFor={inputId} className="sr-only">
              Escribe una pregunta técnica sobre el portafolio de Santiago Avirama
            </label>
            <input
              ref={inputRef}
              id={inputId}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Pregunta sobre proyectos o stack..."
              minLength={3}
              maxLength={500}
              disabled={loading}
              className="flex-1 rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500 focus:border-cyan-500/60 focus:outline-none disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || input.trim().length < 3}
              aria-label="Enviar pregunta"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-cyan-500/40 bg-cyan-500/15 text-cyan-300 transition-colors hover:bg-cyan-500/25 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <SendIcon className="size-3.5" />
            </button>
          </form>
        </section>
      ) : (
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Abrir asistente técnico del portafolio"
          className="group inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-slate-950/90 px-4 py-2.5 font-mono text-xs font-medium text-slate-100 shadow-lg shadow-cyan-950/40 backdrop-blur-md transition-all hover:border-cyan-400 hover:bg-slate-900 hover:text-cyan-200"
        >
          <MessageSquareTextIcon className="size-4 text-cyan-400 transition-transform group-hover:scale-110" />
          <span>Pregúntale al RAG</span>
        </button>
      )}
    </div>
  );
}
