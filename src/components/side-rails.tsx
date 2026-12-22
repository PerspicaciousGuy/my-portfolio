import { site, socials } from "@/data/site";
import { Icon } from "./icon";

/** Social links and the email address in the margins, on wide screens only. */
export function SideRails() {
  return (
    <>
      <div className="rail rail-left">
        {socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="icon-link" aria-label={s.label}>
            <Icon name={s.icon} />
          </a>
        ))}
      </div>
      <div className="rail rail-right">
        <a href={`mailto:${site.email}`} className="rail-email">
          {site.email}
        </a>
      </div>
    </>
  );
}
