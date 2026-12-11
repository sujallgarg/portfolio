import Image from "next/image";
import { Icon } from "@/components/Icon";
import { FEATURED, MORE_PROJECTS } from "@/data/site";

const pad = (n: number) => String(n).padStart(2, "0");

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title">
      <div className="pad">
        <div className="work-head">
          <div>
            <p className="label mono">
              <b>01</b> Selected work
            </p>
            <h2 className="h2" id="work-title" style={{ marginTop: 26 }}>
              <span className="mask">
                <span>Real products,</span>
              </span>
              <span className="mask">
                <span className="it">live on the web.</span>
              </span>
            </h2>
          </div>
          <p className="reveal">
            Ideas I took from a blank repo to a working product. Each one taught me something about building, shipping and
            what people actually want.
          </p>
        </div>

        {FEATURED.map((p, i) => (
          <article key={p.id} className={`scene${i % 2 ? " flip" : ""}`} aria-labelledby={`${p.id}-name`}>
            <div className="scene-text">
              <div className="scene-index mono reveal">
                <span>
                  <b>{pad(i + 1)}</b> / {pad(FEATURED.length)}
                  {i === 0 ? " — Flagship" : ""}
                </span>
                <span>{p.category}</span>
              </div>
              <h3 className="scene-name" id={`${p.id}-name`}>
                <span className="mask">
                  <span>{p.name}</span>
                </span>
              </h3>
              <p className="scene-tag reveal">{p.tagline}</p>
              <p className="scene-desc reveal">{p.description}</p>
              <ul className="feats reveal">
                {p.features.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="stack mono reveal">{p.tech.join("  ·  ")}</p>
              <div className="scene-actions reveal">
                <a className="btn btn-ink" href={p.liveUrl} target="_blank" rel="noopener noreferrer" data-magnetic>
                  Visit live site <Icon name="arrow" size={15} />
                </a>
                {p.githubUrl && (
                  <a
                    className="btn btn-ghost"
                    href={p.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-magnetic
                    aria-label={`${p.name} source code on GitHub (opens in a new tab)`}
                  >
                    <Icon name="github" size={16} /> GitHub
                  </a>
                )}
              </div>
            </div>

            <div className="media-wrap">
              <a
                className="media"
                href={p.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="Visit"
                aria-label={`Open the ${p.name} live site (opens in a new tab)`}
              >
                <div className="media-bar" aria-hidden>
                  <i />
                  <i />
                  <i />
                  <span>{p.displayUrl}</span>
                </div>
                <div className="media-img">
                  <Image
                    src={p.image}
                    alt={`${p.name} homepage`}
                    width={1440}
                    height={900}
                    sizes="(max-width: 1100px) 100vw, 60vw"
                  />
                </div>
              </a>
              <div className="media-note mono">
                <span>● Live — {p.displayUrl}</span>
                <span>{pad(i + 1)}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function MoreProjects() {
  return (
    <section className="more" id="experiments" aria-labelledby="more-title">
      <div className="pad">
        <div className="more-head">
          <div>
            <p className="label mono">
              <b>02</b> More experiments
            </p>
            <h2 className="h2" id="more-title" style={{ marginTop: 26 }}>
              <span className="mask">
                <span>Side projects &amp;</span>
              </span>
              <span className="mask">
                <span className="it">small bets.</span>
              </span>
            </h2>
          </div>
          <p className="reveal">
            Games, agents, Web3 experiments and the occasional idea that didn&apos;t make it. Every one of them shipped
            something I learned from.
          </p>
        </div>

        <div className="list">
          {MORE_PROJECTS.map((m, i) => {
            const href = m.liveUrl ?? m.githubUrl;
            const inner = (
              <>
                <span className="n mono">{pad(i + 1)}</span>
                <div>
                  <h3>{m.name}</h3>
                  <p>{m.description}</p>
                </div>
                <span className="cat mono">
                  {m.category}
                  <br />
                  {m.status}
                  {href ? (m.liveUrl ? " · Live site" : " · Source") : ""}
                </span>
                <span className="go" aria-hidden>
                  {href ? "→" : ""}
                </span>
              </>
            );
            return href ? (
              <a
                key={m.name}
                className="item reveal"
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                data-peek={m.image}
                data-cursor={m.image ? undefined : m.liveUrl ? "Visit" : "Code"}
                aria-label={`${m.name}: ${m.liveUrl ? "live site" : "source on GitHub"} (opens in a new tab)`}
              >
                {inner}
              </a>
            ) : (
              <div key={m.name} className="item reveal">
                {inner}
              </div>
            );
          })}
        </div>
      </div>
      {/* Floating preview that follows the pointer over rows (pointer devices only) */}
      <div className="peek" aria-hidden>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img alt="" src="/projects/zentower.webp" loading="lazy" decoding="async" />
      </div>
    </section>
  );
}
