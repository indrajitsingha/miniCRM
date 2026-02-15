import type { Lead } from "./types";
import { format } from "date-fns";
import StatusDropdown from "./StatusDropdown";

interface Props {
  lead: Lead;
}

export default function LeadProfileCard({ lead }: Props) {
  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-xl font-semibold">{lead.name}</h2>
          <p className="text-muted-foreground">{lead.company || "—"}</p>
        </div>

        <StatusDropdown leadId={lead.id} currentStatus={lead.status} />
      </div>

      <div className="grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-muted-foreground">Owner</p>
          <p>{lead.owner}</p>
        </div>

        <div>
          <p className="text-muted-foreground">Created</p>
          <p title={format(new Date(lead.createdAt), "PPpp")}>
            {format(new Date(lead.createdAt), "PPP")}
          </p>
        </div>

        <div>
          <p className="text-muted-foreground">Last Activity</p>
          <p title={format(new Date(lead.lastActivity), "PPpp")}>
            {format(new Date(lead.lastActivity), "PPP")}
          </p>
        </div>
      </div>
    </div>
  );
}
