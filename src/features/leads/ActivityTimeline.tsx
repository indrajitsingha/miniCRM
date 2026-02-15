import { useState } from "react";
import { formatDistanceToNow, format } from "date-fns";
import { useInfiniteQuery } from "@tanstack/react-query";
import type { PaginatedResponse, Activity } from "./types";

async function fetchActivities(leadId: string, cursor?: string) {
  const res = await fetch(
    `/api/leads/${leadId}/activities?cursor=${cursor ?? ""}`
  );
  if (!res.ok) throw new Error("Failed to fetch activities");
  return res.json();
}

interface Props {
  leadId: string;
}

export default function ActivityTimeline({ leadId }: Props) {
  const [hasMore, setHasMore] = useState(true);

  const {
    data,
    fetchNextPage,
    isFetchingNextPage,
    isLoading,
  } = useInfiniteQuery({
    queryKey: ["activities", leadId],
    queryFn: ({ pageParam }) =>
      fetchActivities(leadId, pageParam as string | undefined),
    getNextPageParam: (lastPage: PaginatedResponse<Activity>) => {
      if (!lastPage.data || lastPage.data.length === 0) {
        setHasMore(false);
        return undefined;
      }
      const nextPage = lastPage.page + 1;
      if (nextPage <= Math.ceil(lastPage.total / lastPage.limit)) {
        return nextPage;
      }
      setHasMore(false);
      return undefined;
    },
    initialPageParam: undefined,
  });

  if (isLoading) return <p>Loading timeline...</p>;

  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-6">
      <h3 className="text-lg font-semibold">Activity Timeline</h3>

      <div className="space-y-4">
        {data?.pages.map((page) =>
          page.data.map((activity: Activity) => (
            <div
              key={activity.id}
              className="border-l-2 pl-4 relative"
            >
              <div className="absolute -left-2 top-2 w-3 h-3 bg-primary rounded-full" />

              <p className="text-sm">{activity.content}</p>

              <p
                className="text-xs text-muted-foreground"
                title={format(
                  new Date(activity.createdAt),
                  "PPpp"
                )}
              >
                {formatDistanceToNow(
                  new Date(activity.createdAt),
                  { addSuffix: true }
                )}
              </p>
            </div>
          ))
        )}
      </div>

      {hasMore && (
        <button
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
          className="mt-4 text-sm text-primary underline"
        >
          {isFetchingNextPage ? "Loading..." : "Load more"}
        </button>
      )}
    </div>
  );
}
