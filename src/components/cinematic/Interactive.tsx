"use client";

import { useEffect, useState } from "react";

const fmt = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kolkata",
  hour: "2-digit",
  minute: "2-digit",
});

/** Live IST clock. The time is read only inside the effect, never during render. */
export function Clock() {
  const [time, setTime] = useState("--:--");
  useEffect(() => {
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <span>{time}</span>;
}

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className="mag mg"
      data-cursor="COPY"
      onClick={() => {
        navigator.clipboard?.writeText(email).then(
          () => setCopied(true),
          () => (window.location.href = `mailto:${email}`),
        );
      }}
    >
      {copied ? (
        "Copied ✓"
      ) : (
        <>
          Copy my
          <br />
          email ↗
        </>
      )}
    </button>
  );
}
