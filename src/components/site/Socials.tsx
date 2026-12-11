import { Icon } from "@/components/Icon";
import { LIVE_SOCIALS, SOCIALS } from "@/data/site";

/** Row of icon links. Only profiles with a verified URL are shown. */
export function SocialIcons({ tabIndex }: { tabIndex?: number }) {
  return (
    <div className="socials-row">
      {LIVE_SOCIALS.map((s) => (
        <a
          key={s.id}
          href={s.href}
          target="_blank"
          rel="noopener noreferrer"
          className="circle"
          data-magnetic
          aria-label={`${s.label} (opens in a new tab)`}
          title={s.label}
          tabIndex={tabIndex}
        >
          <Icon name={s.icon} size={17} />
        </a>
      ))}
    </div>
  );
}

/** Full list of profiles for the closing section. Missing URLs render as "Coming soon". */
export function SocialList() {
  return (
    <div className="links">
      {SOCIALS.map((s) =>
        s.href ? (
          <a
            key={s.id}
            className="link"
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${s.label} (opens in a new tab)`}
          >
            <Icon name={s.icon} size={18} />
            <b>{s.label}</b>
            <small>{s.handle}</small>
            <span className="go" aria-hidden>
              <Icon name="arrow" size={16} />
            </span>
          </a>
        ) : (
          <div key={s.id} className="link soon">
            <Icon name={s.icon} size={18} />
            <b>{s.label}</b>
            <small>Coming soon</small>
            <span />
          </div>
        ),
      )}
    </div>
  );
}
