import * as React from "react";
import type { MDXRemoteProps } from "next-mdx-remote/rsc";
import { ChevronRightIcon } from "lucide-react";
import { MermaidDiagram } from "@/components/mdx/MermaidDiagram";
import { Reveal } from "@/components/motion/Reveal";

function extractTextFromChildren(node: React.ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractTextFromChildren).join("");
  }
  if (React.isValidElement<{ children?: React.ReactNode }>(node)) {
    return extractTextFromChildren(node.props.children);
  }
  return "";
}

export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export const mdxComponents: NonNullable<MDXRemoteProps["components"]> = {
  Decision: ({ title, open, children }: { title: string; open?: boolean; children?: React.ReactNode }) => (
    <details open={open} className="group my-3 rounded-2xl border border-slate-800 bg-slate-900/40 px-4">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-xl py-3 text-base font-semibold text-slate-100 focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:outline-none [&::-webkit-details-marker]:hidden">
        <ChevronRightIcon className="size-4 shrink-0 text-cyan-400 group-open:rotate-90" />
        {title}
      </summary>
      <div className="pb-1">{children}</div>
    </details>
  ),
  h2: ({ children, ...props }: React.ComponentPropsWithoutRef<"h2">) => (
    <Reveal className="mt-12 mb-4 first:mt-0">
      <h2
        id={slugify(extractTextFromChildren(children))}
        className="scroll-mt-20 border-b border-slate-800/80 pb-3 text-2xl font-bold tracking-tight text-white"
        {...props}
      >
        {children}
      </h2>
    </Reveal>
  ),
  h3: ({ children, ...props }: React.ComponentPropsWithoutRef<"h3">) => (
    <h3
      className="mt-8 mb-3 text-lg font-semibold tracking-tight text-cyan-400"
      {...props}
    >
      {children}
    </h3>
  ),
  p: ({ children, ...props }: React.ComponentPropsWithoutRef<"p">) => (
    <p
      className="my-4 text-base leading-relaxed text-slate-300"
      {...props}
    >
      {children}
    </p>
  ),
  ul: ({ children, ...props }: React.ComponentPropsWithoutRef<"ul">) => (
    <Reveal>
      <ul
        className="my-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-300 marker:text-cyan-400"
        {...props}
      >
        {children}
      </ul>
    </Reveal>
  ),
  ol: ({ children, ...props }: React.ComponentPropsWithoutRef<"ol">) => (
    <Reveal>
      <ol
        className="my-4 list-decimal space-y-2 pl-6 text-base leading-relaxed text-slate-300 marker:font-mono marker:text-cyan-400"
        {...props}
      >
        {children}
      </ol>
    </Reveal>
  ),
  li: ({ children, ...props }: React.ComponentPropsWithoutRef<"li">) => (
    <li
      className="pl-1 leading-relaxed text-slate-300"
      {...props}
    >
      {children}
    </li>
  ),
  strong: ({
    children,
    ...props
  }: React.ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-semibold text-white" {...props}>
      {children}
    </strong>
  ),
  a: ({
    children,
    href,
    ...props
  }: React.ComponentPropsWithoutRef<"a">) => {
    const isExternal = typeof href === "string" && href.startsWith("http");
    return (
      <a
        href={href}
        {...(isExternal
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
        className="break-words font-mono text-sm font-medium text-cyan-400 underline decoration-cyan-500/40 underline-offset-4 transition-colors duration-200 hover:text-emerald-300 hover:decoration-emerald-400/60"
        {...props}
      >
        {children}
      </a>
    );
  },
  blockquote: ({
    children,
    ...props
  }: React.ComponentPropsWithoutRef<"blockquote">) => (
    <Reveal>
      <blockquote
        className="my-6 rounded-r-2xl border-l-2 border-cyan-400 bg-slate-900/60 py-3 pr-4 pl-4 text-sm italic text-slate-300 backdrop-blur-md transition-colors duration-200 hover:border-emerald-500/60"
        {...props}
      >
        {children}
      </blockquote>
    </Reveal>
  ),
  table: ({ children, ...props }: React.ComponentPropsWithoutRef<"table">) => (
    <Reveal>
      <div className="my-6 overflow-x-auto rounded-2xl border border-slate-800/90 bg-slate-900/45 backdrop-blur-md transition-colors duration-200 hover:border-emerald-500/40">
        <table className="w-full border-collapse text-left text-sm" {...props}>
          {children}
        </table>
      </div>
    </Reveal>
  ),
  thead: ({ children, ...props }: React.ComponentPropsWithoutRef<"thead">) => (
    <thead
      className="border-b border-slate-800 bg-slate-950/80 font-mono text-xs text-cyan-300"
      {...props}
    >
      {children}
    </thead>
  ),
  th: ({ children, ...props }: React.ComponentPropsWithoutRef<"th">) => (
    <th className="px-4 py-3 font-semibold" {...props}>
      {children}
    </th>
  ),
  td: ({ children, ...props }: React.ComponentPropsWithoutRef<"td">) => (
    <td
      className="border-t border-slate-800/70 px-4 py-3 text-slate-300"
      {...props}
    >
      {children}
    </td>
  ),
  pre: ({ children, ...props }: React.ComponentPropsWithoutRef<"pre">) => {
    const childArray = React.Children.toArray(children);
    for (const child of childArray) {
      if (
        React.isValidElement<{ className?: string; children?: React.ReactNode }>(
          child,
        )
      ) {
        const childClassName =
          typeof child.props.className === "string"
            ? child.props.className
            : "";
        if (childClassName.includes("language-mermaid")) {
          const chartText = extractTextFromChildren(child.props.children);
          return <MermaidDiagram chart={chartText} />;
        }
      }
    }

    return (
      <Reveal>
        <pre
          className="my-6 overflow-x-auto rounded-2xl border border-slate-800/90 bg-slate-950/90 p-4 font-mono text-xs leading-relaxed text-slate-200 shadow-inner transition-colors duration-200 hover:border-emerald-500/40"
          {...props}
        >
          {children}
        </pre>
      </Reveal>
    );
  },
  code: ({
    className,
    children,
    ...props
  }: React.ComponentPropsWithoutRef<"code">) => {
    const isBlockCode =
      typeof className === "string" && className.includes("language-");
    if (isBlockCode) {
      return (
        <code className={className} {...props}>
          {children}
        </code>
      );
    }

    return (
      <code
        className="break-words rounded border border-cyan-500/25 bg-cyan-500/10 px-1.5 py-0.5 font-mono text-[0.85em] text-cyan-300"
        {...props}
      >
        {children}
      </code>
    );
  },
};
