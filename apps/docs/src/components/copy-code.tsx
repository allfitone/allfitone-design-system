"use client";

import { useEffect, useRef, useState } from "react";

import { FoundationIcon } from "@allfitone/react/icons";

/**
 * A value a reader will paste into their own code: a custom property, an icon
 * name, an import path. The text is the control, so nothing has to be selected
 * by hand, and the confirmation stays next to it.
 */
export function CopyCode({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Without clipboard access the text stays selectable; claiming a copy
      // that did not happen would be worse than saying nothing.
      return;
    }

    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <span className="copy-code" data-copied={copied || undefined}>
      <button
        type="button"
        className="copy-code__action"
        onClick={copy}
        aria-label={`Copy ${value}`}
        data-token-variable={value.startsWith("--afo-") ? value : undefined}
      >
        <code>{value}</code>
        <FoundationIcon className="copy-code__confirmation" name="check" size="sm" decorative />
      </button>
      <span className="sr-only" role="status">{copied ? "Copied" : ""}</span>
    </span>
  );
}
