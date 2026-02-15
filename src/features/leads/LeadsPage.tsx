import { useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { useLeads } from "./hooks";
import { useDebounce } from "../../hooks/useDebounce";
import { LeadsFilterBar } from "./components/LeadsFilterBar";
import { LeadsDataTable } from "./components/LeadsDataTable";
import { AddLeadDialog } from "./components/AddLeadDialog";
import { Button } from "@/components/ui/button";

export default function LeadsPage() {
  const [params, setParams] = useSearchParams();
  const search = params.get("q") || "";
  const status = params.get("status") || "all";
  const sortBy = params.get("sortBy") || "createdAt";
  const limit = Number(params.get("limit") || 15);

  const debouncedSearch = useDebounce(search, 400);

  const queryParams = useMemo(() => {
    const p = new URLSearchParams();
    if (debouncedSearch) p.set("q", debouncedSearch);
    if (status && status !== "all") p.set("status", status);
    p.set("sortBy", sortBy);
    p.set("limit", String(limit));
    return p;
  }, [debouncedSearch, status, sortBy, limit]);

  const {
    data,
    isLoading,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage
  } = useLeads(queryParams);


  const leads = useMemo(() => {
    return data?.pages.flatMap(page => page.data) || [];
  }, [data]);

  const totalLeads = data?.pages[0]?.total || 0;

  const handleSearchChange = (val: string) => {
    setParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("q", val);
      newParams.set("page", "1");
      return newParams;
    });
  };

  const handleStatusChange = (val: string) => {
    setParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("status", val);
      newParams.set("page", "1");
      return newParams;
    });
  };

  const handleSortChange = (val: string) => {
    setParams((prev) => {
      const newParams = new URLSearchParams(prev);
      newParams.set("sortBy", val);
      return newParams;
    });
  };

  if (isError) return <div className="p-8 text-red-500">Error loading leads</div>;

  return (
    <div className="p-6 flex flex-col h-[calc(100vh-4rem)] container mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Leads Dashboard</h1>
          <p className="text-muted-foreground">Manage your prospects and follow-ups.</p>
        </div>
        <AddLeadDialog />
      </div>

      <LeadsFilterBar
        search={search}
        status={status}
        sortBy={sortBy}
        onSearchChange={handleSearchChange}
        onStatusChange={handleStatusChange}
        onSortChange={handleSortChange}
      />

      <div className="flex-1 overflow-hidden flex flex-col bg-background border rounded-md">
        <LeadsDataTable data={leads} isLoading={isLoading} />

        
        <div className="flex items-center justify-between p-4 border-t bg-muted/20">
          <div className="text-sm text-muted-foreground">
            Showing {leads.length} of {totalLeads} leads
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => fetchNextPage()}
            disabled={!hasNextPage || isFetchingNextPage}
          >
            {isFetchingNextPage ? "Loading..." : hasNextPage ? "Load More" : "No More Leads"}
          </Button>
        </div>
      </div>
    </div>
  );
}
