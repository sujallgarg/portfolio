import { SITE } from "@/data/site";
import { CopyEmail } from "./CopyEmail";
import { SocialList } from "./Socials";

export function Contact() {
  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <div className="pad">
        <p className="label mono">
          <b>05</b> Contact
        </p>
        <h2 className="contact-title" id="contact-title">
          <span className="mask">
            <span>Have an idea</span>
          </span>
          <span className="mask">
            <span>worth building?</span>
          </span>
          <span className="mask">
            <span className="it">Let&apos;s talk.</span>
          </span>
        </h2>

        <div className="contact-row">
          <a className="hello" href={`mailto:${SITE.email}`} data-magnetic data-cursor="Email">
            Say
            <br />
            hello →
          </a>
          <div>
            <p className="contact-sub reveal">
              I&apos;m always up for meeting founders, builders and people working on interesting problems, whether
              it&apos;s a product collaboration, an automation project or just swapping ideas.
            </p>
            <div className="reveal">
              <SocialList />
              <CopyEmail email={SITE.email} />
            </div>
          </div>
        </div>
      </div>

      <footer className="pad">
        <div className="foot mono">
          <span>© 2026 {SITE.name}</span>
          <span>{SITE.role}</span>
          <a href="#top" data-scroll>
            Back to top ↑
          </a>
        </div>
        <p className="big-name" aria-hidden>
          Sujal Garg
        </p>
      </footer>
    </section>
  );
}
