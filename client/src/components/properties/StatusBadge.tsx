import { Badge } from "~/components/ui/Badge";
import { STATUS_OPTIONS } from "~/constants";
import type { PropertyStatus } from "~/types";

export function StatusBadge({ status }: { status: PropertyStatus }) {
  return <Badge tone={status}>{STATUS_OPTIONS.find((s) => s.value === status)?.label ?? status}</Badge>;
}
