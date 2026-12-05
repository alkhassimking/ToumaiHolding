import Image from "next/image";

/** Venture logo, or a neutral monogram until the official logo is supplied. */
export default function CompanyLogo({ src, name, size = 64, className = "" }: { src: string | null; name: string; size?: number; className?: string }) {
  if (!src) {
    const initials = name
      .replace(/^Toumai\s*/i, "T")
      .split(/(?=[A-Z])/)
      .map((p) => p[0])
      .join("")
      .slice(0, 2);
    return (
      <span
        className={`inline-grid place-items-center rounded-2xl border border-gold/30 bg-gradient-to-br from-gold/20 to-transparent text-gold-light font-display ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.36 }}
        aria-hidden="true"
        dir="ltr"
      >
        {initials}
      </span>
    );
  }
  return <Image src={src} alt="" width={size} height={size} className={`object-contain ${className}`} style={{ width: size, height: size }} />;
}
