import { INTERESTS, SKILLS } from "@/data/site";

const LINE =
  "I spot problems worth solving, build the software to solve them, and put it in front of real people.";

/** Scroll-scrubbed statement: words light up as you read. */
export function Statement() {
  const words = LINE.split(" ");
  return (
    <section className="statement pad" aria-label="Statement">
      <p className="label mono">
        <b>—</b> Hi, I&apos;m Sujal
      </p>
      <p className="line">
        {words.map((w, i) => (
          <span key={i}>
            <span className={`w${i >= words.length - 2 ? " it" : ""}`}>{w}</span>{" "}
          </span>
        ))}
      </p>
    </section>
  );
}

export function Marquee() {
  const skills = SKILLS.flatMap((g) => g.items);
  const verbs = ["Idea", "Prototype", "Launch", "Iterate", "Automate", "Learn"];
  return (
    <div className="marquee" aria-hidden>
      <div className="track" data-dir="-1">
        {[0, 1].map((k) => (
          <div key={k} style={{ display: "flex" }}>
            {skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="track alt" data-dir="1">
        {[0, 1].map((k) => (
          <div key={k} style={{ display: "flex" }}>
            {[...verbs, ...verbs].map((s, i) => (
              <span key={i}>{s}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function About() {
  return (
    <section className="about pad" id="about" aria-labelledby="about-title">
      <div>
        <p className="label mono">
          <b>03</b> About
        </p>
        <h2 className="h2" id="about-title">
          <span className="mask">
            <span>Not just</span>
          </span>
          <span className="mask">
            <span>writing code.</span>
          </span>
          <span className="mask">
            <span className="it">Building products.</span>
          </span>
        </h2>
        <p className="about-copy reveal">
          I&apos;m a full-stack developer and indie maker from India. Most of what I build sits where AI, automation and
          product thinking meet: SaaS tools, AI agents and small experiments that might turn into startups.
        </p>
        <p className="about-copy reveal">
          I learn fastest by launching. Some of my projects took off, some didn&apos;t, and every one of them made the next
          one better.
        </p>
      </div>
      <div>
        <p className="label mono reveal" style={{ marginTop: 6 }}>
          What I&apos;m into
        </p>
        <ul className="interests">
          {INTERESTS.map((it, i) => (
            <li key={it.title} className="reveal">
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <b>{it.title}</b>
                <p>{it.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section className="skills pad" id="skills" aria-labelledby="skills-title">
      <p className="label mono">
        <b>04</b> Skills &amp; technology
      </p>
      <h2 className="h2" id="skills-title" style={{ marginTop: 26 }}>
        <span className="mask">
          <span>The toolkit behind</span>
        </span>
        <span className="mask">
          <span className="it">the products.</span>
        </span>
      </h2>
      <div className="skill-grid">
        {SKILLS.map((g, i) => (
          <div key={g.group} className="skill-col reveal">
            <span className="mono">
              {String(i + 1).padStart(2, "0")} — {g.group}
            </span>
            <ul>
              {g.items.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
