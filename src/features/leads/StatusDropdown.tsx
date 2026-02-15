import { useUpdateLeadStatus } from "./hooks";
import type { LeadStatus } from "./types";

interface Props {
  leadId: string;
  currentStatus: LeadStatus;
}

const statuses: LeadStatus[] = ["New", "Qualified", "Won", "Lost"];

export default function StatusDropdown({
  leadId,
  currentStatus,
}: Props) {
  const mutation = useUpdateLeadStatus(leadId);

  return (
    <select
      value={currentStatus}
      onChange={(e) => mutation.mutate(e.target.value)}
      className="border rounded px-2 py-1"
      disabled={mutation.isPending}
    >
      {statuses.map((status) => (
        <option key={status} value={status}>
          {status}
        </option>
      ))}
    </select>
  );
}
