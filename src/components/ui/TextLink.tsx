import { ArrowRight } from "lucide-react";

/** Text link with a trailing arrow (mirrored in right-to-left pages). */
export default function TextLink({ href, children, className = "" }: { href: string; children: React.ReactNode; className?: string }) {
  return (
    <a href={href} className={`text-link ${className}`}>
      {children}
      <ArrowRight className="w-4 h-4 shrink-0 rtl-flip" strokeWidth={1.75} aria-hidden="true" />
    </a>
  );
}
