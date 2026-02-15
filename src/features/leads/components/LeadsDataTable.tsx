import * as ReactWindow from "react-window";
import { useNavigate } from "react-router-dom";
import type { Lead } from "../types";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import React, { useMemo } from "react";

const ReactWindowAny = ReactWindow as any;
const List = ReactWindowAny.FixedSizeList || ReactWindowAny.List || ReactWindowAny.default?.FixedSizeList || ReactWindowAny.default?.List || ReactWindow;

interface Props {
    data: Lead[];
    isLoading?: boolean;
}

interface RowProps {
    index: number;
    style: React.CSSProperties;
    data: Lead[]; 
}

const Row = ({ index, style, data }: RowProps) => {
    const lead = data[index];
    const navigate = useNavigate();

    if (!lead) return null;

    return (
        <div
            style={style}
            className="flex items-center border-b hover:bg-muted/50 cursor-pointer text-sm"
            onClick={() => navigate(`/leads/${lead.id}`)}
        >
            <div className="flex-1 px-4 font-medium truncate">{lead.name}</div>
            <div className="flex-1 px-4 truncate text-muted-foreground">{lead.company}</div>
            <div className="w-[120px] px-4">
                <Badge
                    variant={
                        lead.status === "Won"
                            ? "default"
                            : lead.status === "Lost"
                                ? "destructive"
                                : "secondary"
                    }
                >
                    {lead.status}
                </Badge>
            </div>
            <div className="flex-1 px-4 truncate">{lead.owner}</div>
            <div className="flex-1 px-4 text-muted-foreground">
                {format(new Date(lead.createdAt), "MMM d, yyyy")}
            </div>
            <div className="flex-1 px-4 text-muted-foreground">
                {format(new Date(lead.lastActivity), "MMM d, HH:mm")}
            </div>
        </div>
    );
};

export function LeadsDataTable({ data, isLoading }: Props) {
    const rowProps = useMemo(() => ({ data }), [data]);

    if (isLoading) {
        return <div className="p-8 text-center bg-background border rounded-md">Loading leads...</div>;
    }

    if (data.length === 0) {
        return (
            <div className="p-8 text-center border rounded-md bg-muted/10">
                <p className="text-muted-foreground">No leads found.</p>
            </div>
        );
    }

    return (
        <div className="border rounded-md bg-background flex-1 flex flex-col min-h-0">
            
            <div className="flex items-center h-10 border-b bg-muted/50 text-sm font-medium text-muted-foreground shrink-0">
                <div className="flex-1 px-4">Name</div>
                <div className="flex-1 px-4">Company</div>
                <div className="w-[120px] px-4">Status</div>
                <div className="flex-1 px-4">Owner</div>
                <div className="flex-1 px-4">Created</div>
                <div className="flex-1 px-4">Last Activity</div>
            </div>

            
            <div className="flex-1 min-h-0">
                <List
                    style={{ height: 500, width: "100%" }}
                    rowCount={data.length}
                    rowHeight={50}
                    rowComponent={Row as any}
                    rowProps={rowProps}
                />
            </div>

            <div className="p-2 text-xs text-muted-foreground text-center border-t shrink-0">
                Showing {data.length} leads
            </div>
        </div>
    );
}
