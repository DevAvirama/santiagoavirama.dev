"use client";

import { Fragment, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRightIcon,
  BookOpenIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  Loader2Icon,
  RotateCcwIcon,
  SendIcon,
  SparklesIcon,
  TerminalIcon,
  Trash2Icon,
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
  timestamp: string;
  sources?: SourceItem[];
}

type AbortReason = "timeout" | "closed" | "superseded" | null;

const RAG_API_URL = (
  process.env.NEXT_PUBLIC_RAG_API_URL ||
  "https://portafolio-rag-api-bnoa42plpq-uc.a.run.app"
).replace(/\/+$/, "");

const REQUEST_TIMEOUT_MS = 25_000;

const SUGGESTED_QUESTIONS = [
  "¿Cómo está construida la IA RAG de este portafolio?",
  "¿Qué arquitectura y base de datos usa PorciTech?",
  "¿Cuál fue el rol de Santiago en PorciTech y Doc-Scan?",
];

const URL_REGEX = /(https?:\/\/[^\s),]+[^\s.,;!?):])/g;

function formatTime(): string {
  return new Date().toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function stripResidualMarkdown(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "$1")
    .replace(/`([^`]+)`/g, "$1");
}

function renderInlineLinks(text: string) {
  const cleaned = stripResidualMarkdown(text);
  const parts = cleaned.split(URL_REGEX);
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      return (
        <a
          key={idx}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-0.5 break-all font-mono text-[11px] text-cyan-300 underline decoration-cyan-500/40 underline-offset-2 transition-colors hover:text-cyan-200"
        >
          <span>{part.replace(/^https?:\/\/(www\.)?/, "")}</span>
          <ArrowUpRightIcon className="size-3 shrink-0" />
        </a>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

/**
 * Cursor luminoso tipo Gemini Web mientras el texto va apareciendo.
 */
function StreamingCursor() {
  return (
    <span
      aria-hidden="true"
      className="ml-1 inline-block h-3.5 w-1.5 translate-y-0.5 animate-pulse rounded-sm bg-gradient-to-b from-cyan-300 to-indigo-400 shadow-[0_0_8px_rgba(56,189,248,0.85)]"
    />
  );
}

/**
 * Formatea la respuesta del asistente separando párrafos y listas con viñetas,
 * aplicando texto justificado con guiones automáticos (`text-justify hyphens-auto`).
 */
function FormattedAssistantText({
  content,
  isStreaming = false,
}: {
  content: string;
  isStreaming?: boolean;
}) {
  const lines = content.split(/\r?\n/);
  const blocks: Array<
    { type: "paragraph"; text: string } | { type: "list"; items: string[] }
  > = [];

  let paragraphBuffer: string[] = [];
  let listBuffer: string[] = [];

  const flushParagraph = () => {
    if (paragraphBuffer.length > 0) {
      blocks.push({ type: "paragraph", text: paragraphBuffer.join(" ") });
      paragraphBuffer = [];
    }
  };

  const flushList = () => {
    if (listBuffer.length > 0) {
      blocks.push({ type: "list", items: listBuffer });
      listBuffer = [];
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) {
      flushParagraph();
      flushList();
      continue;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.+)$/);
    if (bulletMatch?.[1]) {
      flushParagraph();
      listBuffer.push(bulletMatch[1].trim());
    } else {
      flushList();
      paragraphBuffer.push(line);
    }
  }
  flushParagraph();
  flushList();

  return (
    <div
      lang="es"
      className="space-y-2.5 text-[12.5px] leading-relaxed text-slate-200"
    >
      {blocks.map((block, idx) => {
        const isLastBlock = idx === blocks.length - 1;
        return block.type === "paragraph" ? (
          <motion.p
            key={idx}
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.22 }}
            className="text-justify hyphens-auto"
          >
            {renderInlineLinks(block.text)}
            {isStreaming && isLastBlock && <StreamingCursor />}
          </motion.p>
        ) : (
          <ul key={idx} className="space-y-1.5 pl-0.5">
            {block.items.map((item, itemIdx) => {
              const isLastItem =
                isLastBlock && itemIdx === block.items.length - 1;
              return (
                <motion.li
                  key={itemIdx}
                  initial={{ opacity: 0.45 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-start gap-2"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(56,189,248,0.8)]"
                  />
                  <span className="flex-1 text-justify hyphens-auto">
                    {renderInlineLinks(item)}
                    {isStreaming && isLastItem && <StreamingCursor />}
                  </span>
                </motion.li>
              );
            })}
          </ul>
        );
      })}
    </div>
  );
}

/**
 * Revelado progresivo por tokens/palabras al estilo Gemini Web:
 * avanza de forma fluida por bloques de palabras en ~1.1s–1.8s totales,
 * respeta `prefers-reduced-motion` y no re-anima mensajes históricos al reabrir el panel.
 */
function AnimatedAssistantBody({
  message,
  shouldAnimate,
  onProgress,
  onComplete,
}: {
  message: ChatMessage;
  shouldAnimate: boolean;
  onProgress: () => void;
  onComplete: (id: string) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const skipAnimation = !shouldAnimate || Boolean(prefersReducedMotion);

  const [visibleLength, setVisibleLength] = useState<number>(0);

  useEffect(() => {
    if (skipAnimation) {
      return;
    }

    const total = message.content.length;
    // Calibra el paso para que respuestas cortas y largas tarden ~1.0s - 1.7s fluidos
    const stepChars = Math.max(10, Math.ceil(total / 52));
    let current = 0;

    const timer = window.setInterval(() => {
      current = Math.min(total, current + stepChars);
      // Avanzar hasta el próximo espacio cercano para revelar palabras completas sin cortar sílabas
      while (
        current < total &&
        message.content[current] !== " " &&
        message.content[current] !== "\n"
      ) {
        current++;
      }

      setVisibleLength(current);
      onProgress();

      if (current >= total) {
        window.clearInterval(timer);
        onComplete(message.id);
      }
    }, 24);

    return () => window.clearInterval(timer);
  }, [message.content, message.id, onComplete, onProgress, shouldAnimate, skipAnimation]);

  const isStreaming = !skipAnimation && visibleLength < message.content.length;
  const displayedText = isStreaming
    ? message.content.slice(0, Math.max(1, visibleLength))
    : message.content;

  return (
    <>
      {/* Para lectores de pantalla se expone el texto completo una sola vez sin parpadeo */}
      <span className="sr-only">{stripResidualMarkdown(message.content)}</span>
      <div aria-hidden="true">
        <FormattedAssistantText
          content={displayedText}
          isStreaming={isStreaming}
        />
      </div>
    </>
  );
}

export function PortfolioChatWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [animatingId, setAnimatingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(
    null,
  );
  const [expandedSources, setExpandedSources] = useState<
    Record<string, boolean>
  >({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const prefersReducedMotion = useReducedMotion();
  const inputId = useId();
  const msgSeqRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);
  const abortReasonRef = useRef<AbortReason>(null);
  const messagesContainerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const wasOpenRef = useRef(false);

  const scrollToBottom = (behavior: ScrollBehavior = "smooth") => {
    const container = messagesContainerRef.current;
    if (!container) return;
    container.scrollTo({
      top: container.scrollHeight,
      behavior,
    });
  };

  // Gestión de foco accesible al abrir y cerrar el panel
  useEffect(() => {
    if (open) {
      wasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        inputRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const frame = window.requestAnimationFrame(() => {
        triggerRef.current?.focus();
      });
      return () => window.cancelAnimationFrame(frame);
    }
  }, [open]);

  useEffect(() => {
    if (open) {
      scrollToBottom("smooth");
    }
  }, [messages.length, loading, error, open]);

  // Abortar únicamente al desmontar el componente completo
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
    setAnimatingId(null);
    setOpen(false);
  }

  function clearConversation() {
    if (abortRef.current) {
      abortReasonRef.current = "closed";
      abortRef.current.abort();
      abortRef.current = null;
      setLoading(false);
    }
    setAnimatingId(null);
    setMessages([]);
    setError(null);
    setLastFailedQuestion(null);
    setExpandedSources({});
    inputRef.current?.focus();
  }

  async function copyAnswer(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(stripResidualMarkdown(text));
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 1800);
    } catch {
      // Ignorar si el navegador restringe portapapeles
    }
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

    setAnimatingId(null);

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
      msgSeqRef.current += 1;
      const userId = `u-${msgSeqRef.current}`;
      setMessages((prev) => [
        ...prev,
        {
          id: userId,
          role: "user",
          content: question,
          timestamp: formatTime(),
        },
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

      msgSeqRef.current += 1;
      const assistantId = `a-${msgSeqRef.current}`;
      setAnimatingId(prefersReducedMotion ? null : assistantId);
      setMessages((prev) => [
        ...prev,
        {
          id: assistantId,
          role: "assistant",
          content: cleanAnswer,
          timestamp: formatTime(),
          sources: Array.isArray(data.sources) ? data.sources : [],
        },
      ]);
    } catch (err) {
      if (abortRef.current !== controller) return;

      const isAbort = err instanceof DOMException && err.name === "AbortError";
      if (isAbort && abortReasonRef.current !== "timeout") {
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
    <div className="fixed right-3 bottom-3 z-50 max-w-[calc(100vw-1.5rem)] sm:right-6 sm:bottom-6 sm:max-w-[calc(100vw-3rem)]">
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.section
            key="rag-panel"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            aria-label="Asistente técnico del portafolio"
            className="relative flex h-[min(36rem,calc(100dvh-1.5rem))] max-h-[calc(100dvh-1.5rem)] w-[min(27rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-950/95 shadow-[0_20px_60px_-10px_rgba(8,145,178,0.35),0_0_0_1px_rgba(56,189,248,0.12)] backdrop-blur-xl sm:h-[min(36rem,calc(100dvh-3rem))] sm:max-h-[calc(100dvh-3rem)] sm:w-[min(27rem,calc(100vw-3rem))]"
          >
            {/* Línea de acento luminoso superior */}
            <div
              aria-hidden="true"
              className="h-[2px] w-full shrink-0 bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500"
            />

            {/* Header */}
            <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-800/90 bg-slate-900/80 px-4 py-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="relative inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 text-cyan-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
                  <TerminalIcon className="size-4" />
                  <span
                    aria-hidden="true"
                    className="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-emerald-400 ring-2 ring-slate-950"
                  />
                </span>
                <div className="min-w-0">
                  <p className="truncate font-mono text-xs font-semibold tracking-tight text-slate-100">
                    rag<span className="text-cyan-400">@</span>santiagoavirama
                  </p>
                  <p className="truncate font-mono text-[10px] text-slate-400">
                    Cloud Run · Gemini RAG · respuestas verificadas
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={clearConversation}
                    title="Limpiar conversación"
                    aria-label="Limpiar conversación"
                    className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-cyan-300 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
                  >
                    <Trash2Icon className="size-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={closePanel}
                  title="Cerrar (Esc)"
                  aria-label="Cerrar asistente técnico"
                  className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none"
                >
                  <XIcon className="size-4" />
                </button>
              </div>
            </header>

            {/* Messages */}
            <div
              ref={messagesContainerRef}
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              aria-label="Historial de conversación"
              className="bg-tech-grid min-h-0 flex-1 space-y-3.5 overflow-y-auto overscroll-contain px-4 py-3.5"
            >
              {messages.length === 0 ? (
                <div className="space-y-3.5">
                  <div
                    lang="es"
                    className="rounded-xl border border-slate-800/90 bg-slate-900/70 p-3.5 text-justify hyphens-auto text-[12.5px] leading-relaxed text-slate-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]"
                  >
                    Consulta de forma directa sobre mi experiencia, decisiones de
                    arquitectura en{" "}
                    <span className="font-mono font-medium text-cyan-300">
                      PorciTech
                    </span>{" "}
                    y{" "}
                    <span className="font-mono font-medium text-cyan-300">
                      Doc-Scan
                    </span>
                    , stack técnico o disponibilidad para prácticas profesionales.
                    Cada respuesta se respalda únicamente con documentación real
                    del portafolio.
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[10px] font-medium uppercase tracking-wider text-slate-400">
                      Consultas rápidas sugeridas
                    </p>
                    {SUGGESTED_QUESTIONS.map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => void sendQuestion(q, true)}
                        disabled={loading}
                        className="group flex w-full items-center justify-between gap-2 rounded-xl border border-slate-800/90 bg-slate-900/55 px-3.5 py-2.5 text-left text-xs text-slate-200 transition-all hover:border-cyan-400/50 hover:bg-slate-900 hover:text-cyan-200 hover:shadow-[0_0_20px_-8px_rgba(56,189,248,0.4)] focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none disabled:opacity-50"
                      >
                        <span className="leading-snug">{q}</span>
                        <ArrowUpRightIcon className="size-3.5 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-cyan-400" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => {
                  const isExpanded = Boolean(expandedSources[msg.id]);
                  const sourcesListId = `sources-${msg.id}`;
                  const isCopied = copiedId === msg.id;
                  const isMessageAnimating = animatingId === msg.id;

                  if (msg.role === "user") {
                    return (
                      <motion.div
                        key={msg.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.16 }}
                        className="ml-8 flex flex-col items-end gap-1"
                      >
                        <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-500">
                          <span>Tú</span>
                          <span>·</span>
                          <span>{msg.timestamp}</span>
                        </div>
                        <div
                          lang="es"
                          className={`rounded-2xl rounded-tr-sm border border-cyan-500/35 bg-gradient-to-br from-cyan-950/60 to-indigo-950/40 px-3.5 py-2.5 text-[12.5px] leading-relaxed text-slate-100 shadow-sm ${
                            msg.content.length > 90
                              ? "text-justify hyphens-auto"
                              : "text-left"
                          }`}
                        >
                          {msg.content}
                        </div>
                      </motion.div>
                    );
                  }

                  return (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                      className="mr-3 flex flex-col items-start gap-1"
                    >
                      <div className="flex w-full items-center justify-between px-0.5 font-mono text-[10px] text-slate-500">
                        <span className="inline-flex items-center gap-1.5 text-cyan-300/90">
                          <SparklesIcon
                            className={`size-3 text-cyan-400 ${
                              isMessageAnimating ? "animate-spin" : ""
                            }`}
                          />
                          <span>IA · RAG</span>
                          <span className="text-slate-600">·</span>
                          <span className="text-slate-500">{msg.timestamp}</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => void copyAnswer(msg.id, msg.content)}
                          aria-label="Copiar respuesta"
                          className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-slate-400 transition-colors hover:bg-slate-800/80 hover:text-cyan-300"
                        >
                          {isCopied ? (
                            <>
                              <CheckIcon className="size-3 text-emerald-400" />
                              <span className="text-emerald-300">Copiado</span>
                            </>
                          ) : (
                            <>
                              <CopyIcon className="size-3" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="w-full space-y-2.5 rounded-2xl rounded-tl-sm border border-slate-800/95 bg-slate-900/85 px-3.5 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                        <AnimatedAssistantBody
                          message={msg}
                          shouldAnimate={isMessageAnimating}
                          onProgress={() => scrollToBottom("auto")}
                          onComplete={(completedId) => {
                            setAnimatingId((curr) =>
                              curr === completedId ? null : curr,
                            );
                          }}
                        />

                        {!isMessageAnimating &&
                          msg.sources &&
                          msg.sources.length > 0 && (
                            <motion.div
                              initial={{ opacity: 0, y: 4 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.2 }}
                              className="border-t border-slate-800/90 pt-2"
                            >
                              <button
                                type="button"
                                aria-expanded={isExpanded}
                                aria-controls={sourcesListId}
                                onClick={() => toggleSources(msg.id)}
                                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                              >
                                <BookOpenIcon className="size-3" />
                                <span>
                                  Fuentes verificadas ({msg.sources.length})
                                </span>
                                <ChevronDownIcon
                                  className={`size-3 transition-transform duration-200 ${
                                    isExpanded ? "rotate-180" : ""
                                  }`}
                                />
                              </button>
                              {isExpanded && (
                                <ul
                                  id={sourcesListId}
                                  className="mt-2 space-y-1 font-mono text-[10px] text-slate-300"
                                >
                                  {msg.sources.map((src, idx) => (
                                    <li
                                      key={`${msg.id}-${idx}`}
                                      className="flex items-center justify-between gap-2 rounded-lg border border-slate-800/80 bg-slate-950/80 px-2.5 py-1.5"
                                    >
                                      <span className="truncate">
                                        {src.section}{" "}
                                        <span className="text-slate-500">
                                          ({src.source})
                                        </span>
                                      </span>
                                      <span className="shrink-0 rounded bg-cyan-500/15 px-1.5 py-0.5 text-cyan-300">
                                        {Math.round(src.score * 100)}%
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              )}
                            </motion.div>
                          )}
                      </div>
                    </motion.div>
                  );
                })
              )}

              {loading && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  role="status"
                  aria-live="polite"
                  className="mr-6 flex items-center gap-2.5 rounded-xl border border-cyan-500/25 bg-slate-900/75 px-3.5 py-2.5 font-mono text-[11px] text-cyan-300"
                >
                  <Loader2Icon className="size-3.5 shrink-0 animate-spin text-cyan-400" />
                  <span>Consultando índice vectorial en Cloud Run...</span>
                </motion.div>
              )}

              {error && (
                <div
                  role="alert"
                  lang="es"
                  className="space-y-2 rounded-xl border border-amber-500/40 bg-amber-950/30 px-3.5 py-2.5 text-justify hyphens-auto text-xs text-amber-200"
                >
                  <p>{error}</p>
                  {lastFailedQuestion && (
                    <button
                      type="button"
                      onClick={() => void sendQuestion(lastFailedQuestion, false)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-950/60 px-2.5 py-1 font-mono text-[11px] text-amber-200 transition-colors hover:bg-amber-900/60"
                    >
                      <RotateCcwIcon className="size-3" />
                      <span>Reintentar consulta</span>
                    </button>
                  )}
                </div>
              )}

            </div>

            {/* Input */}
            <form
              onSubmit={handleSubmit}
              className="shrink-0 border-t border-slate-800/90 bg-slate-900/80 p-3"
            >
              <div className="flex items-center gap-2">
                <label htmlFor={inputId} className="sr-only">
                  Escribe una pregunta técnica sobre el portafolio de Santiago
                  Avirama
                </label>
                <input
                  ref={inputRef}
                  id={inputId}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Pregunta sobre proyectos, arquitectura o stack..."
                  minLength={3}
                  maxLength={500}
                  disabled={loading}
                  className="flex-1 rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2.5 text-xs text-slate-100 placeholder:text-slate-500 transition-colors focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-400/30 focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={loading || input.trim().length < 3}
                  aria-label="Enviar pregunta"
                  className="inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-[0_0_20px_-5px_rgba(56,189,248,0.55)] transition-all hover:brightness-110 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-35 disabled:shadow-none"
                >
                  <SendIcon className="size-3.5 stroke-[2.25]" />
                </button>
              </div>
              {input.length >= 350 && (
                <p className="mt-1.5 text-right font-mono text-[10px] text-slate-400">
                  {input.length}/500
                </p>
              )}
            </form>
          </motion.section>
        ) : (
          <motion.div
            key="rag-trigger"
            initial={{ opacity: 0, scale: 0.9, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 8 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="relative"
          >
            {/* Halo exterior luminoso */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 opacity-40 blur-md transition-opacity duration-300"
            />
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Abrir asistente de inteligencia artificial del portafolio"
              className="group relative inline-flex max-w-full items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-500 p-[1.5px] shadow-[0_8px_32px_-4px_rgba(56,189,248,0.55)] transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-cyan-300 focus-visible:outline-none"
            >
              <span className="inline-flex items-center gap-2 rounded-full bg-slate-950/85 px-3.5 py-2 backdrop-blur-md transition-colors group-hover:bg-slate-950/70 sm:gap-2.5 sm:px-4 sm:py-2.5">
                <span className="relative flex size-6 items-center justify-center rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500 text-slate-950 shadow-[0_0_12px_rgba(56,189,248,0.65)]">
                  <SparklesIcon className="size-3.5 stroke-[2.25] transition-transform duration-300 group-hover:rotate-12" />
                </span>
                <span className="flex flex-col items-start leading-none">
                  <span className="text-xs font-semibold tracking-tight text-white">
                    Pregúntale a mi IA
                  </span>
                  <span className="mt-0.5 font-mono text-[9.5px] text-cyan-300">
                    RAG · Cloud Run
                  </span>
                </span>
                <span className="relative ml-0.5 flex size-2">
                  <span
                    aria-hidden="true"
                    className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75"
                  />
                  <span
                    aria-hidden="true"
                    className="relative inline-flex size-2 rounded-full bg-emerald-400"
                  />
                </span>
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
