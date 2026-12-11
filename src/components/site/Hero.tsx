import { Icon } from "@/components/Icon";
import { SITE } from "@/data/site";
import { HeroNet } from "./HeroNet";
import { SocialIcons } from "./Socials";

function Chars({ text }: { text: string }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span key={i} className="ch">
          {c}
        </span>
      ))}
    </>
  );
}

export function Hero() {
  return (
    <section className="hero" id="top" aria-label="Introduction">
      <HeroNet />
      <div className="hero-inner pad">
        <div className="hero-top mono rise">
          <span className="avail">
            <i aria-hidden /> Open to projects &amp; collaborations
          </span>
          <span className="loc">Based in {SITE.location} — Portfolio 2026</span>
        </div>

        <h1 className="hero-name" aria-label={SITE.name}>
          <span className="word" aria-hidden>
            <Chars text="Sujal" />
          </span>{" "}
          <span className="word" aria-hidden>
            <Chars text="Garg" />
            <span className="ch dot-g">.</span>
          </span>
        </h1>

        <div className="hero-grid">
          <p className="hero-role rise">
            {SITE.roleLead} &amp;
            <br />
            <span className="it">{SITE.roleAccent}</span>
          </p>
          <p className="hero-statement rise">{SITE.statement}</p>
          <div className="hero-ctas rise">
            <a href="#work" className="btn btn-ink" data-scroll data-magnetic>
              Explore My Work <Icon name="arrow" size={15} />
            </a>
            <a href="#contact" className="btn btn-ghost" data-scroll data-magnetic>
              Let&apos;s Connect
            </a>
          </div>
        </div>

        <div className="hero-foot rise">
          <SocialIcons />
          <span className="scroll-cue mono">
            <i aria-hidden /> Scroll to explore
          </span>
        </div>
      </div>
    </section>
  );
}
