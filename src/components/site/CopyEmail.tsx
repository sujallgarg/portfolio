"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);

  return (
    <button
      type="button"
      className="copy"
      onClick={() => navigator.clipboard?.writeText(email).then(() => setCopied(true), () => {})}
      aria-live="polite"
    >
      <Icon name="mail" size={15} />
      {copied ? "Copied to clipboard ✓" : `${email} — click to copy`}
    </button>
  );
}
