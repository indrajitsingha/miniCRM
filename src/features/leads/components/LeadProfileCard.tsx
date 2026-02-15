import { useState } from "react";
import type { Lead } from "@/features/leads/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { useUpdateLeadStatus } from "../hooks";
import { format } from "date-fns";
import { Mail, Phone, Calendar, User, Building, Pencil, DollarSign, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EditLeadDialog } from "./EditLeadDialog";

interface Props {
    lead: Lead;
}

export default function LeadProfileCard({ lead }: Props) {
    const updateStatus = useUpdateLeadStatus(lead.id);
    const [editOpen, setEditOpen] = useState(false);

    return (
        <>
            <Card className="overflow-hidden border-2 hover:shadow-lg transition-all duration-300">
                
                <div className={` p-6 border-b-2`}>
                    <div className="flex items-start justify-between">
                        <div className="space-y-2 flex-1">
                            <h2 className="text-3xl font-bold tracking-tight">{lead.name}</h2>
                            <div className="flex items-center gap-2 flex-wrap">
                                <Building className="h-4 w-4 opacity-70" />
                                <span className="text-lg font-medium">{lead.company}</span>
                            </div>
                        </div>
                        <div className="flex items-start gap-2">
                            <Badge
                                variant={lead.status === "Won" ? "default" : lead.status === "Lost" ? "destructive" : "secondary"}
                                className="text-sm px-3 py-1"
                            >
                                {lead.status}
                            </Badge>
                            <Button
                                variant="ghost"
                                size="icon"
                                className="h-8 w-8 hover:bg-background/50"
                                onClick={() => setEditOpen(true)}
                                title="Edit Lead Details"
                            >
                                <Pencil className="h-4 w-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                <CardContent className="p-6 space-y-6">
                    
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Contact Information</h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
                                    <Mail className="h-5 w-5 text-primary" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-muted-foreground">Email</p>
                                    <p className="text-sm font-medium truncate">{lead.email || "No email"}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-background">
                                    <Phone className="h-5 w-5 text-primary" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-muted-foreground">Phone</p>
                                    <p className="text-sm font-medium truncate">{lead.phone || "No phone"}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="space-y-3">
                        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Lead Details</h3>
                        <div className="grid gap-3 sm:grid-cols-2">
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                                <User className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Owner</p>
                                    <p className="text-sm font-medium">{lead.owner}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                                <Calendar className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Created</p>
                                    <p className="text-sm font-medium">{format(new Date(lead.createdAt), "MMM d, yyyy")}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                                <DollarSign className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Value</p>
                                    <p className="text-sm font-medium">${lead.value?.toLocaleString() || "0"}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/50">
                                <TrendingUp className="h-5 w-5 text-muted-foreground" />
                                <div>
                                    <p className="text-xs text-muted-foreground">Last Activity</p>
                                    <p className="text-sm font-medium">{format(new Date(lead.lastActivity), "MMM d, HH:mm")}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="pt-4 border-t">
                        <div className="flex items-center justify-between gap-4 flex-wrap">
                            <label className="text-sm font-semibold">Update Status</label>
                            <Select
                                value={lead.status}
                                onValueChange={(val) => updateStatus.mutate(val)}
                                disabled={updateStatus.isPending}
                            >
                                <SelectTrigger className="w-[180px]">
                                    <SelectValue placeholder="Select status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="New">New</SelectItem>
                                    <SelectItem value="Qualified">Qualified</SelectItem>
                                    <SelectItem value="Won">Won</SelectItem>
                                    <SelectItem value="Lost">Lost</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </CardContent>
            </Card>
            <EditLeadDialog lead={lead} open={editOpen} onOpenChange={setEditOpen} />
        </>
    );
}
