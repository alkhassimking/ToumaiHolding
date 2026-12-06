import type { VentureStatus } from "@/i18n/types";

export default function StatusBadge({ status, label }: { status: VentureStatus; label: string }) {
  return (
    <span className="badge" data-status={status}>
      {label}
    </span>
  );
}
