import { STATUS_STYLES, statusLabel, type Status } from "@/lib/constants";

export function StatusChip({ status }: { status: Status }) {
  const styles = STATUS_STYLES[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-xs font-medium ${styles.label}`}
    >
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${styles.dot}`}
        aria-hidden="true"
      />
      {statusLabel(status)}
    </span>
  );
}