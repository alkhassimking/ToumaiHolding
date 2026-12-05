import Image from "next/image";
import { ASSETS } from "@/config/site";

/** Official transparent TOUMAI symbol + wordmark. */
export default function Brand({ size = 36, wordmark = true, className = "" }: { size?: number; wordmark?: boolean; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className}`} dir="ltr">
      <Image src={ASSETS.logo} alt="" width={size} height={size} className="shrink-0 object-contain" style={{ width: size, height: size }} priority />
      {wordmark && <span className="wordmark text-ivory text-[1.35rem] leading-none translate-y-[1px]">TOUMAI</span>}
    </span>
  );
}
