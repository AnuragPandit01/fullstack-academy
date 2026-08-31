"use client";

import { CheckCircle2, Lightbulb } from "lucide-react";
import { useState } from "react";

interface PracticeBoxProps {
  title?: string;
  description: string;
  hint?: string;
}

export default function PracticeBox({
  title = "Your turn",
  description,
  hint,
}: PracticeBoxProps) {
  const [showHint, setShowHint] = useState(false);

  return (
    <section
      className="my-8 overflow-hidden rounded-3xl border"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
        boxShadow: "var(--shadow-sm)",
      }}
    >
      <div
        className="border-b p-5 sm:p-6"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-start gap-4">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{
              background:
                "color-mix(in srgb, var(--accent-orange) 13%, transparent)",
              color: "var(--accent-orange)",
            }}
          >
            <CheckCircle2 size={20} />
          </div>

          <div>
            <h3
              className="text-base font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {title}
            </h3>

            <p
              className="mt-2 text-sm leading-6"
              style={{ color: "var(--text-secondary)" }}
            >
              {description}
            </p>
          </div>
        </div>
      </div>

      {hint && (
        <div className="p-5 sm:p-6">
          <button
            type="button"
            onClick={() => setShowHint(!showHint)}
            className="inline-flex items-center gap-2 text-sm font-bold"
            style={{ color: "var(--accent-gold)" }}
          >
            <Lightbulb size={16} />

            {showHint ? "Hide hint" : "Show hint"}
          </button>

          {showHint && (
            <div
              className="mt-3 rounded-xl border p-4 text-sm leading-6"
              style={{
                borderColor: "var(--border)",
                background: "var(--surface-soft)",
                color: "var(--text-secondary)",
              }}
            >
              {hint}
            </div>
          )}
        </div>
      )}
    </section>
  );
}