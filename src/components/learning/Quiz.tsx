"use client";

import {
  CheckCircle2,
  RotateCcw,
  XCircle,
} from "lucide-react";

import { useState } from "react";

interface QuizProps {
  question: string;
  options?: string[];
  answer: number;
  explanation?: string;
}

export default function Quiz({
  question,
  options = [],
  answer,
  explanation,
}: QuizProps) {
  const [selected, setSelected] = useState<number | null>(
    null,
  );

  const answered = selected !== null;
  const correct = selected === answer;

  const validOptions = options.filter(
    (option): option is string =>
      typeof option === "string" &&
      option.trim().length > 0,
  );

  function handleSelect(index: number) {
    if (answered) {
      return;
    }

    setSelected(index);
  }

  function resetQuiz() {
    setSelected(null);
  }

  return (
    <section
      className="my-8 rounded-3xl border p-5 sm:p-7"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
      }}
    >
      {/* Quiz label */}
      <p
        className="text-xs font-black uppercase tracking-[0.14em]"
        style={{
          color: "var(--accent-violet)",
        }}
      >
        Quick quiz
      </p>

      {/* Question */}
      <h3
        className="mt-3 text-lg font-bold leading-7 sm:text-xl"
        style={{
          color: "var(--text-primary)",
        }}
      >
        {question}
      </h3>

      {/* Options */}
      {validOptions.length > 0 ? (
        <div className="mt-6 space-y-3">
          {validOptions.map((option, index) => {
            const isSelected =
              selected === index;

            const isCorrect =
              index === answer;

            let borderColor =
              "var(--border)";

            let background =
              "var(--surface-soft)";

            if (answered && isCorrect) {
              borderColor =
                "var(--accent-mint)";

              background =
                "color-mix(in srgb, var(--accent-mint) 10%, transparent)";
            } else if (
              answered &&
              isSelected &&
              !isCorrect
            ) {
              borderColor =
                "var(--accent-coral)";

              background =
                "color-mix(in srgb, var(--accent-coral) 10%, transparent)";
            }

            return (
              <button
                key={`${option}-${index}`}
                type="button"
                disabled={answered}
                onClick={() =>
                  handleSelect(index)
                }
                className="flex w-full items-center gap-3 rounded-2xl border p-4 text-left text-sm transition-transform hover:-translate-y-0.5 disabled:cursor-default sm:p-5"
                style={{
                  borderColor,
                  background,
                  color: "var(--text-primary)",
                }}
              >
                {/* Option letter */}
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-bold"
                  style={{
                    borderColor:
                      "var(--border)",
                    background:
                      "var(--surface)",
                  }}
                >
                  {String.fromCharCode(
                    65 + index,
                  )}
                </span>

                {/* Option text */}
                <span className="min-w-0 flex-1">
                  {option}
                </span>

                {/* Correct icon */}
                {answered && isCorrect && (
                  <CheckCircle2
                    size={18}
                    className="shrink-0"
                    style={{
                      color:
                        "var(--accent-mint)",
                    }}
                  />
                )}

                {/* Incorrect icon */}
                {answered &&
                  isSelected &&
                  !isCorrect && (
                    <XCircle
                      size={18}
                      className="shrink-0"
                      style={{
                        color:
                          "var(--accent-coral)",
                      }}
                    />
                  )}
              </button>
            );
          })}
        </div>
      ) : (
        /* Safe fallback */
        <div
          className="mt-6 rounded-2xl border p-4 text-sm"
          style={{
            borderColor: "var(--border)",
            background:
              "var(--surface-soft)",
            color:
              "var(--text-secondary)",
          }}
        >
          Quiz options are currently
          unavailable.
        </div>
      )}

      {/* Result */}
      {answered && (
        <div
          className="mt-5 rounded-2xl border p-4"
          style={{
            borderColor: correct
              ? "var(--accent-mint)"
              : "var(--accent-coral)",

            background: correct
              ? "color-mix(in srgb, var(--accent-mint) 8%, transparent)"
              : "color-mix(in srgb, var(--accent-coral) 8%, transparent)",
          }}
        >
          <div className="flex items-start gap-3">
            {correct ? (
              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0"
                style={{
                  color:
                    "var(--accent-mint)",
                }}
              />
            ) : (
              <XCircle
                size={20}
                className="mt-0.5 shrink-0"
                style={{
                  color:
                    "var(--accent-coral)",
                }}
              />
            )}

            <div>
              <strong
                className="text-sm"
                style={{
                  color: correct
                    ? "var(--accent-mint)"
                    : "var(--accent-coral)",
                }}
              >
                {correct
                  ? "Correct!"
                  : "Not quite."}
              </strong>

              {explanation && (
                <p
                  className="mt-1 text-sm leading-6"
                  style={{
                    color:
                      "var(--text-secondary)",
                  }}
                >
                  {explanation}
                </p>
              )}
            </div>
          </div>

          {/* Try again */}
          <button
            type="button"
            onClick={resetQuiz}
            className="mt-4 inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-semibold"
            style={{
              borderColor:
                "var(--border)",
              background:
                "var(--surface)",
              color:
                "var(--text-secondary)",
            }}
          >
            <RotateCcw size={15} />
            Try again
          </button>
        </div>
      )}
    </section>
  );
}