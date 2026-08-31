interface CalloutProps {
  children: React.ReactNode;
  type?: "info" | "tip" | "warning" | "important";
  title?: string;
}

const styles = {
  info: {
    accent: "var(--accent-purple)",
    background:
      "color-mix(in srgb, var(--accent-purple) 8%, transparent)",
  },

  tip: {
    accent: "var(--accent-mint)",
    background:
      "color-mix(in srgb, var(--accent-mint) 8%, transparent)",
  },

  warning: {
    accent: "var(--accent-orange)",
    background:
      "color-mix(in srgb, var(--accent-orange) 8%, transparent)",
  },

  important: {
    accent: "var(--accent-pink)",
    background:
      "color-mix(in srgb, var(--accent-pink) 8%, transparent)",
  },
};

export default function Callout({
  children,
  type = "info",
  title,
}: CalloutProps) {
  const style = styles[type];

  return (
    <aside
      className="my-8 rounded-2xl border-l-4 p-5 sm:p-6"
      style={{
        borderColor: style.accent,
        background: style.background,
      }}
    >
      {title && (
        <h3
          className="mb-2 text-sm font-bold"
          style={{
            color: style.accent,
          }}
        >
          {title}
        </h3>
      )}

      <div
        className="text-sm leading-7 sm:text-base"
        style={{
          color: "var(--text-secondary)",
        }}
      >
        {children}
      </div>
    </aside>
  );
}