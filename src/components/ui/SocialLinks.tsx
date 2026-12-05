import { SOCIAL_LINKS } from "@/config/site";
import { SOCIAL_ICONS } from "./Icons";

export default function SocialLinks({ label, newTab }: { label: string; newTab: string }) {
  return (
    <ul className="flex flex-wrap gap-2.5" aria-label={label}>
      {SOCIAL_LINKS.map((s) => {
        const Icon = SOCIAL_ICONS[s.id];
        return (
          <li key={s.id}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="grid place-items-center w-11 h-11 rounded-full border border-gold/20 text-sand hover:text-gold-light hover:border-gold/60 transition-colors"
            >
              <Icon className="w-[18px] h-[18px]" />
              <span className="sr-only">
                {s.label} {newTab}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
