"use client";

import { RotateCcw, Play, Code2, Eye } from "lucide-react";
import { useMemo, useState } from "react";

type Tab = "html" | "css" | "javascript";

interface TryItProps {
  title?: string;
  initialHtml?: string;
  initialCss?: string;
  initialJavaScript?: string;
}

const defaultHtml = `<div class="card">
  <h1>Hello World!</h1>
  <p>Edit this code and click Run.</p>
  <button onclick="showMessage()">Click Me</button>
</div>`;

const defaultCss = `.card {
  max-width: 420px;
  margin: 40px auto;
  padding: 24px;
  border-radius: 16px;
  text-align: center;
  background: #f5f5f5;
  font-family: Arial, sans-serif;
}

h1 {
  margin-bottom: 10px;
}

button {
  padding: 10px 18px;
  border: 0;
  border-radius: 8px;
  cursor: pointer;
}`;

const defaultJavaScript = `function showMessage() {
  alert("Hello from JavaScript!");
}`;

export default function TryIt({
  title = "Try It Yourself",
  initialHtml = defaultHtml,
  initialCss = defaultCss,
  initialJavaScript = defaultJavaScript,
}: TryItProps) {
  const [activeTab, setActiveTab] = useState<Tab>("html");

  const [html, setHtml] = useState(initialHtml);
  const [css, setCss] = useState(initialCss);
  const [javascript, setJavaScript] = useState(
    initialJavaScript,
  );

  const [output, setOutput] = useState("");

  const code = useMemo(() => {
    if (activeTab === "html") return html;
    if (activeTab === "css") return css;
    return javascript;
  }, [activeTab, html, css, javascript]);

  function updateCode(value: string) {
    if (activeTab === "html") {
      setHtml(value);
    } else if (activeTab === "css") {
      setCss(value);
    } else {
      setJavaScript(value);
    }
  }

  function runCode() {
    const documentContent = `
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">

<style>
${css}
</style>

</head>

<body>

${html}

<script>
${javascript}
<\/script>

</body>
</html>
`;

    setOutput(documentContent);
  }

  function resetCode() {
    setHtml(initialHtml);
    setCss(initialCss);
    setJavaScript(initialJavaScript);

    setOutput("");
  }

  return (
    <section
      className="my-10 overflow-hidden rounded-3xl border"
      style={{
        borderColor: "var(--border)",
        background: "var(--surface)",
        boxShadow: "var(--shadow-md)",
      }}
    >
      {/* Header */}
      <div
        className="flex flex-col gap-4 border-b p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between"
        style={{
          borderColor: "var(--border)",
        }}
      >
        <div className="flex items-start gap-3">
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl"
            style={{
              background:
                "color-mix(in srgb, var(--accent-orange) 15%, transparent)",
              color: "var(--accent-orange)",
            }}
          >
            <Code2 size={20} />
          </div>

          <div>
            <h2
              className="text-lg font-bold"
              style={{
                color: "var(--text-primary)",
              }}
            >
              {title}
            </h2>

            <p
              className="mt-1 text-sm"
              style={{
                color: "var(--text-secondary)",
              }}
            >
              Edit the code and see the result instantly.
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={resetCode}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold"
            style={{
              borderColor: "var(--border)",
              color: "var(--text-secondary)",
              background: "var(--surface-soft)",
            }}
          >
            <RotateCcw size={15} />
            Reset
          </button>

          <button
            type="button"
            onClick={runCode}
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold text-white"
            style={{
              background: "var(--accent-orange)",
            }}
          >
            <Play size={15} />
            Run
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex overflow-x-auto border-b px-3 sm:px-4"
        style={{
          borderColor: "var(--border)",
          background: "var(--surface-soft)",
        }}
      >
        {(["html", "css", "javascript"] as Tab[]).map(
          (tab) => {
            const active = activeTab === tab;

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className="relative min-h-12 shrink-0 px-4 text-xs font-bold uppercase tracking-wide sm:px-5"
                style={{
                  color: active
                    ? "var(--accent-orange)"
                    : "var(--text-muted)",
                }}
              >
                {tab}

                {active && (
                  <span
                    className="absolute bottom-0 left-3 right-3 h-0.5 rounded-full"
                    style={{
                      background:
                        "var(--accent-orange)",
                    }}
                  />
                )}
              </button>
            );
          },
        )}
      </div>

      {/* Editor + Preview */}
      <div className="grid lg:grid-cols-2">
        {/* Editor */}
        <div
          className="min-w-0 border-b lg:border-b-0 lg:border-r"
          style={{
            borderColor: "var(--border)",
          }}
        >
          <div
            className="flex min-h-10 items-center justify-between px-4"
            style={{
              background: "var(--surface-soft)",
            }}
          >
            <span
              className="text-[11px] font-bold uppercase tracking-[0.12em]"
              style={{
                color: "var(--text-muted)",
              }}
            >
              Editor
            </span>

            <span
              className="text-[11px]"
              style={{
                color: "var(--text-muted)",
              }}
            >
              {code.length} characters
            </span>
          </div>

          <textarea
            value={code}
            onChange={(event) =>
              updateCode(event.target.value)
            }
            spellCheck={false}
            className="block min-h-[360px] w-full resize-y border-0 p-5 font-mono text-sm leading-7 outline-none"
            style={{
              background: "var(--surface-soft)",
              color: "var(--text-primary)",
            }}
            aria-label={`${activeTab} code editor`}
          />
        </div>

        {/* Preview */}
        <div className="min-w-0">
          <div
            className="flex min-h-10 items-center gap-2 px-4"
            style={{
              background: "var(--surface-soft)",
            }}
          >
            <Eye
              size={14}
              style={{
                color: "var(--text-muted)",
              }}
            />

            <span
              className="text-[11px] font-bold uppercase tracking-[0.12em]"
              style={{
                color: "var(--text-muted)",
              }}
            >
              Preview
            </span>
          </div>

          <div
            className="min-h-[360px] p-3 sm:p-5"
            style={{
              background: "var(--background)",
            }}
          >
            {output ? (
              <iframe
                title="Code preview"
                srcDoc={output}
                sandbox="allow-scripts allow-modals"
                className="h-[330px] w-full rounded-2xl border"
                style={{
                  borderColor: "var(--border)",
                  background: "#ffffff",
                }}
              />
            ) : (
              <div
                className="flex min-h-[330px] items-center justify-center rounded-2xl border border-dashed p-6 text-center"
                style={{
                  borderColor: "var(--border)",
                  color: "var(--text-muted)",
                }}
              >
                <div>
                  <Eye
                    size={28}
                    className="mx-auto mb-3 opacity-50"
                  />

                  <p className="text-sm font-semibold">
                    Click Run to preview your code
                  </p>

                  <p className="mt-1 text-xs">
                    Your HTML, CSS and JavaScript will run
                    here.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div
        className="border-t px-5 py-4 text-xs leading-5"
        style={{
          borderColor: "var(--border)",
          color: "var(--text-muted)",
          background: "var(--surface-soft)",
        }}
      >
        Your code runs locally inside an isolated browser
        preview.
      </div>
    </section>
  );
}