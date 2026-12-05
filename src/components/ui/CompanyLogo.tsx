import Image from "next/image";

interface CompanyLogoProps {
  src: string | null;
  name: string;
  size?: number;
  className?: string;
}

/** Venture logo, or a neutral monogram until the official logo is supplied. */
export default function CompanyLogo({ src, name, size = 72, className = "" }: CompanyLogoProps) {
  if (!src) {
    const initials = name
      .replace(/^Toumai\s*/i, "T")
      .split(/\s+|(?=[A-Z])/)
      .map((p) => p[0])
      .join("")
      .slice(0, 2);
    return (
      <div
        className={`flex items-center justify-center rounded-2xl bg-gradient-to-br from-gold/20 to-gold/5 text-gold font-semibold border border-gold/25 ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.32, fontFamily: "var(--font-display)" }}
        role="img"
        aria-label={`${name}`}
      >
        {initials}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={`${name} logo`}
      width={size}
      height={size}
      className={`object-contain ${className}`}
      sizes={`${size}px`}
    />
  );
}
