"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";

interface CodeBlockProps {
  code: string;
  language?: string;
  title?: string;
}

export default function CodeBlock({
  code,
  language = "text",
  title,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);

      setCopied(true);

      window.setTimeout(() => {
        setCopied(false);
      }, 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="my-6 overflow-hidden rounded-2xl border"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface-soft)",
      }}
    >
      <div
        className="flex min-h-11 items-center justify-between gap-4 border-b px-4 py-2.5"
        style={{
          borderColor: "var(--border)",
          background: "var(--surface)",
        }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className="shrink-0 text-[11px] font-bold uppercase tracking-[0.12em]"
            style={{ color: "var(--text-muted)" }}
          >
            {language}
          </span>

          {title && (
            <span
              className="truncate text-xs font-semibold"
              style={{ color: "var(--text-secondary)" }}
            >
              {title}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={copyCode}
          className="inline-flex min-h-8 shrink-0 items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-transform hover:-translate-y-0.5"
          style={{
            borderColor: "var(--border)",
            color: "var(--text-secondary)",
            background: "var(--surface)",
          }}
        >
          {copied ? (
            <>
              <Check size={14} />
              Copied
            </>
          ) : (
            <>
              <Copy size={14} />
              Copy
            </>
          )}
        </button>
      </div>

      <pre
        className="m-0 overflow-x-auto p-5 text-sm leading-7"
        style={{
          background: "var(--surface-soft)",
          color: "var(--text-primary)",
        }}
      >
        <code>{code}</code>
      </pre>
    </div>
  );
}