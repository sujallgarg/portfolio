import type { ProjectId } from "@/data/site";

/* Deterministic waveform timings (no Math.random during render). */
const WAVE = Array.from({ length: 34 }, (_, i) => ({
  delay: -Math.round((Math.sin(i * 0.7) * 0.5 + 0.5) * 110) / 100,
  duration: Math.round(80 + ((i * 37) % 70)) / 100,
}));

function Scenara() {
  return (
    <div className="scr-in" style={{ background: "#101016" }}>
      <div className="glow par" style={{ background: "var(--violet)", left: "30%", top: "10%" }} />
      <svg
        className="par"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        viewBox="0 0 600 400"
        aria-hidden
      >
        <g stroke="#7c6cff55" strokeWidth="1">
          <line x1="300" y1="200" x2="140" y2="110" />
          <line x1="300" y1="200" x2="470" y2="90" />
          <line x1="300" y1="200" x2="160" y2="310" />
          <line x1="300" y1="200" x2="480" y2="300" />
          <line x1="140" y1="110" x2="470" y2="90" />
          <line x1="160" y1="310" x2="480" y2="300" />
          <line x1="300" y1="200" x2="300" y2="60" />
        </g>
        <circle cx="300" cy="200" r="26" fill="#7c6cff" />
        <circle cx="140" cy="110" r="12" fill="#ff5a1f" />
        <circle cx="470" cy="90" r="14" fill="#3ee0a8" />
        <circle cx="160" cy="310" r="10" fill="#f2c14e" />
        <circle cx="480" cy="300" r="12" fill="#3ee0a8" />
        <circle cx="300" cy="60" r="9" fill="#ff5a1f" />
      </svg>
      <div className="ui-card par2" style={{ left: "6%", top: "8%", width: 240 }}>
        <span className="mono">Round 2 · The Skeptic</span>
        &quot;Acquisition cost could outweigh early margins.&quot;
        <div className="meter">
          <i style={{ width: "30%", background: "var(--ember)" }} />
        </div>
      </div>
      <div className="ui-card par2" style={{ right: "6%", bottom: "10%", width: 230 }}>
        <span className="mono">Final verdict · 30 agents</span>
        <b style={{ fontSize: 22 }}>68% supportive</b>
        <div className="meter">
          <i style={{ width: "68%", background: "var(--mint)" }} />
        </div>
      </div>
    </div>
  );
}

function VoxFlow() {
  return (
    <div className="scr-in" style={{ background: "#0c1210" }}>
      <div className="glow par" style={{ background: "var(--mint)", left: "-10%", top: "30%" }} />
      <div className="par" style={{ position: "absolute", left: "8%", top: "14%" }}>
        <span className="mono" style={{ color: "var(--mint)" }}>
          ● REC 00:14 — Hindi → English
        </span>
        <div className="wave" style={{ marginTop: 20 }}>
          {WAVE.map((w, i) => (
            <i key={i} style={{ animationDelay: `${w.delay}s`, animationDuration: `${w.duration}s` }} />
          ))}
        </div>
      </div>
      <div className="ui-card par2" style={{ right: "6%", top: "18%", width: 300 }}>
        <span className="mono">Transcript · 240ms</span>
        <span className="typer" data-typer="Let's move the launch to Friday and ship onboarding v2 first." />
      </div>
      <div className="ui-card par2" style={{ right: "12%", bottom: "10%", width: 260 }}>
        <span className="mono">Meeting summary</span>• Ship v2 onboarding Friday
        <br />• Riya owns pricing test
        <br />• Follow up with design
      </div>
    </div>
  );
}

function Cognify() {
  const rows: [string, string, string, string, boolean][] = [
    ["Linear", "Enterprise AI seat", "+$12 / seat", "var(--mint)", true],
    ["Vercel", "Hero → AI Cloud", "copy diff", "#7aa2ff", false],
    ["Cursor", "Background agents v2", "major", "var(--ember)", true],
    ["Notion", "Q&A into Plus", "tier shift", "var(--gold)", false],
  ];
  return (
    <div className="scr-in" style={{ background: "#0f0f14" }}>
      <div className="glow par" style={{ background: "#3b6cff", right: "-10%", top: "-10%" }} />
      <div className="par2" style={{ position: "absolute", left: "7%", right: "7%", top: "12%" }}>
        <div className="mono" style={{ color: "var(--dim)", marginBottom: 6 }}>
          Signal diff monitor
        </div>
        <div className="serif" style={{ fontSize: 26, letterSpacing: "-.03em", marginBottom: 18 }}>
          Competitor positioning feed
        </div>
        <div className="tbl ui-card" style={{ position: "relative", padding: 0, width: "100%" }}>
          <div>
            <span>Target</span>
            <span>Shift</span>
            <span>Delta</span>
          </div>
          {rows.map(([t, s, d, c, flash], i) => (
            <div
              key={t}
              className={flash ? "flash" : undefined}
              style={flash && i > 0 ? { animationDelay: "1s" } : undefined}
            >
              <span>{t}</span>
              <span>{s}</span>
              <span style={{ color: c }}>{d}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function RoastArena() {
  const contenders = [
    { label: "Contender A", name: "SaaS Hero Builder", quote: "Says AI-powered four times and never says what it does.", w: 62, color: "var(--ember)", pos: { left: "7%", top: "24%" } },
    { label: "Contender B", name: "Cloud Ops Suite", quote: "Book a call just to learn the price? Bold.", w: 38, color: "#888", pos: { right: "7%", top: "34%" } },
  ];
  return (
    <div className="scr-in" style={{ background: "#140d0b" }}>
      <div className="glow par" style={{ background: "var(--ember)", left: "20%", top: "20%" }} />
      <div
        className="par"
        style={{ position: "absolute", left: 0, right: 0, top: "12%", textAlign: "center", fontSize: 90, fontWeight: 800, letterSpacing: "-.06em", color: "#ffffff10" }}
      >
        VS
      </div>
      {contenders.map((c) => (
        <div className="ui-card par2" key={c.name} style={{ ...c.pos, width: "42%" }}>
          <span className="mono">{c.label}</span>
          <b style={{ fontSize: 20 }}>{c.name}</b>
          <p style={{ color: "#aaa", marginTop: 6, fontSize: 12 }}>&quot;{c.quote}&quot;</p>
          <div className="meter">
            <i className="vote" data-w={c.w} style={{ width: 0, background: c.color }} />
          </div>
          <span className="mono" style={{ marginTop: 8 }}>
            {c.w}%
          </span>
        </div>
      ))}
    </div>
  );
}

function ZenTower() {
  const blocks = [
    { w: 200, c: "#7a3b16" },
    { w: 150, c: "#a5532a" },
    { w: 120, c: "#c96d36" },
    { w: 90, c: "#e08a4a" },
    { w: 60, c: "var(--gold)" },
  ];
  return (
    <div className="scr-in" style={{ background: "linear-gradient(#1a1712 0%,#2a2218 70%,#14524a 70%)" }}>
      <div
        className="par"
        style={{ position: "absolute", right: "14%", top: "10%", width: 110, height: 110, borderRadius: "50%", background: "var(--gold)", opacity: 0.35, filter: "blur(2px)" }}
      />
      <div className="tower par2">
        {blocks.map((b, i) => (
          <div
            key={i}
            className="blk"
            style={{ bottom: `calc(30% + ${i * 22}px)`, width: b.w, background: b.c, animationDelay: `${i * 0.2}s` }}
          />
        ))}
      </div>
      <div className="ui-card par2" style={{ left: "6%", top: "8%" }}>
        <span className="mono">Today&apos;s best</span>
        <b style={{ fontSize: 22 }}>14.2 m</b> · #3 global
      </div>
    </div>
  );
}

export function ProjectScreen({ id }: { id: ProjectId }) {
  switch (id) {
    case "scenara":
      return <Scenara />;
    case "voxflow":
      return <VoxFlow />;
    case "cognify":
      return <Cognify />;
    case "roast-arena":
      return <RoastArena />;
    case "zentower":
      return <ZenTower />;
  }
}
