"use client";

import { useCallback, useState } from "react";

type CopyInstallCommandProps = {
  text: string;
  copyLabel: string;
  copiedLabel: string;
};

export function CopyInstallCommand({
  text,
  copyLabel,
  copiedLabel,
}: CopyInstallCommandProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }, [text]);

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={copied ? copiedLabel : copyLabel}
      title={copied ? copiedLabel : copyLabel}
      className="inline-flex size-8 shrink-0 items-center justify-center rounded-md border border-white/[0.12] bg-white/[0.06] text-white/70 transition hover:border-[var(--gc-accent)]/40 hover:bg-[var(--gc-accent-soft)] hover:text-[var(--gc-accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gc-accent)]"
    >
      {copied ? (
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 13l4 4L19 7"
          />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden
        >
          <rect
            x="9"
            y="9"
            width="11"
            height="11"
            rx="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"
          />
        </svg>
      )}
    </button>
  );
}
