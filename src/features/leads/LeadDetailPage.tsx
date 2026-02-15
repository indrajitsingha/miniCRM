import { useParams } from "react-router-dom";
import { useLead } from "./hooks";
import LeadProfileCard from "./components/LeadProfileCard";
import ActivityTimeline from "./components/ActivityTimeline";
import NotesEditor from "./components/NotesEditor";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowLeft, Loader2 } from "lucide-react";

export default function LeadDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: lead, isLoading, isError } = useLead(id || "");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center space-y-4">
          <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
          <p className="text-muted-foreground">Loading lead details...</p>
        </div>
      </div>
    );
  }

  if (isError || !lead) {
    return (
      <div className="container mx-auto p-6">
        <div className="text-center py-12 space-y-4">
          <p className="text-red-500 text-lg font-medium">Error loading lead</p>
          <Button asChild variant="outline">
            <Link to="/leads">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Leads
            </Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8 space-y-6">

        <div className="flex items-center gap-4">
          <Button variant="ghost" asChild className="pl-0 hover:bg-transparent hover:underline">
            <Link to="/leads">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Leads
            </Link>
          </Button>
        </div>


        <div className="grid gap-6 lg:grid-cols-3">

          <div className="space-y-6 lg:col-span-1">
            <LeadProfileCard lead={lead} />
            <NotesEditor leadId={lead.id} />
          </div>


          <div className="lg:col-span-2">
            <ActivityTimeline leadId={lead.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
