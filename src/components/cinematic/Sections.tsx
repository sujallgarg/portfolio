import { Fragment } from "react";
import { LAB, MARQUEE, PROCESS, PROJECTS, SITE, STATS } from "@/data/site";
import { Clock, CopyEmail } from "./Interactive";
import { ProjectScreen } from "./ProjectScreens";

export function Nav() {
  const links = [
    ["#work", "Work"],
    ["#lab", "Lab"],
    ["#process", "Process"],
    ["#contact", "Contact"],
  ];
  return (
    <nav>
      <a href="#top" className="logo" data-scroll-link>
        sujal<i>.</i>
      </a>
      <div className="nav-mid">
        {links.map(([href, label]) => (
          <a key={href} href={href} data-scroll-link>
            <span>{label}</span>
            <span>{label}</span>
          </a>
        ))}
      </div>
      <div className="nav-r mono">
        <span className="dot" />
        <span>
          Available · IST <Clock />
        </span>
      </div>
    </nav>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="frame">
        <div className="orb o1" />
        <div className="orb o2" />
        <div className="orb o3" />
        <div className="gridbg" />
        <div className="badge3d" aria-hidden>
          <svg viewBox="0 0 200 200">
            <defs>
              <path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text
              style={{ fontFamily: "var(--font-jetbrains)" }}
              fontSize="13"
              letterSpacing="5.2"
              fill="#ece7dc"
            >
              <textPath href="#circ">BUILD · LAUNCH · LEARN · REPEAT · BUILD · LAUNCH · </textPath>
            </text>
          </svg>
          <b>✦</b>
        </div>
        <div className="hero-c">
          <h1 className="h1">
            <span className="line">
              <span>I build things.</span>
            </span>
            <span className="line">
              <span>Some work, some don&apos;t.</span>
            </span>
            <span className="line">
              <span className="it">I keep building.</span>
            </span>
          </h1>
          <div className="hero-b">
            <div className="mono hb" style={{ color: "var(--dim)" }}>
              ( Independent product builder )
              <br />
              <br />
              Full-stack · AI automation
            </div>
            <p className="hb">
              I turn ambiguous ideas into shipped software: multi-agent AI, voice intelligence,
              browser physics. One experiment at a time.
            </p>
            <div className="mono hb" style={{ color: "var(--dim)" }}>
              Based in India
              <br />
              <br />
              Working worldwide
            </div>
            <div className="scroll-ind hb" />
          </div>
        </div>
      </div>
    </section>
  );
}

const words = (text: string, keyPrefix: string) =>
  text
    .split(" ")
    .filter(Boolean)
    .map((w, i) => (
      <Fragment key={`${keyPrefix}${i}`}>
        <span className="w">{w}</span>{" "}
      </Fragment>
    ));

export function Manifesto() {
  return (
    <section className="manifesto">
      <span className="mono">( 00 ) — Manifesto</span>
      <p className="mf" id="mf">
        {words(
          "I don't just write code. I build, launch, experiment and learn in public. Shipping is the easy part.",
          "a",
        )}
        <span className="it">{words("Getting people to care", "b")}</span>
        {words(
          "is the real craft, so every product I make starts with a person, a problem and a deadline.",
          "c",
        )}
      </p>
    </section>
  );
}

export function Marquee() {
  return (
    <div className="marquee" aria-hidden>
      <div className="mq" id="mq">
        {[...MARQUEE, ...MARQUEE].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}

export function Work() {
  return (
    <section className="work" id="work">
      <div className="work-h">
        <h2>
          Selected
          <br />
          <span className="it" style={{ color: "var(--ember)" }}>
            work
          </span>
        </h2>
        <div className="cnt">
          <b id="wcur">01</b> / 0{PROJECTS.length}
        </div>
      </div>
      <div className="track" id="track">
        {PROJECTS.map((p, i) => (
          <article className="panel" key={p.id}>
            <div className="p-info">
              <div>
                <span className="p-num">0{i + 1}</span>
                <h3>{p.name}</h3>
                <div className="mono status" style={{ color: p.statusColor }}>
                  <i style={{ background: p.statusColor }} />
                  {p.status}
                </div>
                <p style={{ marginTop: 16 }}>{p.description}</p>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <div className="p-links">
                {p.live && (
                  <a className="pill solid mg" href={p.live.href} target="_blank" rel="noreferrer">
                    {p.live.label}
                  </a>
                )}
                {p.github && (
                  <a className="pill mg" href={p.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                )}
              </div>
            </div>
            <a
              className="screen tilt"
              data-cursor="VIEW"
              href={p.live?.href ?? p.github ?? "#work"}
              target={p.live || p.github ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={`Open ${p.name}`}
            >
              <div className="bar">
                <i />
                <i />
                <i />
                <span className="url">{p.url}</span>
              </div>
              <ProjectScreen id={p.id} />
              <div className="shine" />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Stats() {
  return (
    <section className="stats">
      {STATS.map((s) => (
        <div className="stat" key={s.label}>
          <b>
            <span className="num" data-to={s.to}>
              0
            </span>
            {s.suffix && <em>{s.suffix}</em>}
          </b>
          <span className="mono">{s.label}</span>
        </div>
      ))}
    </section>
  );
}

export function Lab() {
  return (
    <section className="exp" id="lab">
      <div className="sec-h">
        <h2 className="rv">
          The <span className="it">lab.</span>
        </h2>
        <p className="rv">
          Smaller builds, prototypes and explorations: where I test new interfaces, agents and web
          primitives.
        </p>
      </div>
      <div className="rows">
        {LAB.map((l, i) => (
          <a
            className="row"
            key={l.name}
            data-c={l.color}
            data-t={l.name}
            href={l.href}
            target="_blank"
            rel="noreferrer"
          >
            <span className="mono">0{i + 1}</span>
            <h4>{l.name}</h4>
            <p>{l.description}</p>
            <span className="mono">{l.category}</span>
            <span className="arr">→</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="process" id="process">
      <div className="sec-h">
        <h2 className="rv">
          How I <span className="it">work.</span>
        </h2>
        <p className="rv">From the first question to live iteration, in four honest steps.</p>
      </div>
      <div className="stack">
        {PROCESS.map((c) => (
          <div className="pc" style={c.style} key={c.phase}>
            <div>
              <span className="mono">Phase {c.phase}</span>
              <h3 style={{ marginTop: 20 }}>
                {c.title}
                <br />
                <span className="it" style={c.accent ? { color: "var(--ember)" } : undefined}>
                  {c.italic}
                </span>
              </h3>
            </div>
            <p>{c.text}</p>
            <span className="big">{c.phase}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const links = [
    { label: "Email", handle: SITE.email, href: `mailto:${SITE.email}` },
    SITE.socials.x,
    SITE.socials.github,
    SITE.socials.linkedin,
  ];
  return (
    <section className="contact" id="contact">
      <div className="orb o1" style={{ left: "60%", top: "20%" }} />
      <div className="orb o2" style={{ left: "-10%", top: "50%" }} />
      <span className="mono" style={{ color: "var(--ember)", position: "relative", marginBottom: 30 }}>
        ( 05 ) — Contact
      </span>
      <h2 className="ct">
        <span className="line">
          <span>Have an interesting</span>
        </span>
        <span className="line">
          <span>
            problem? <span className="it">Let&apos;s build.</span>
          </span>
        </span>
      </h2>
      <div className="ct-row">
        <CopyEmail email={SITE.email} />
        <div className="socials">
          {links.map((l) => (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer">
              {l.label} <small>{l.handle}</small>
            </a>
          ))}
        </div>
      </div>
      <div className="giant" id="giant">
        SUJAL GARG
      </div>
      <div className="foot mono">
        <span>© 2026 Sujal Garg</span>
        <span>Designed with curiosity · Built with code</span>
        <a href="#top" data-scroll-link>
          Back to top ↑
        </a>
      </div>
    </section>
  );
}
