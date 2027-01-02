"use client";

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area"

import { type ProjectAnalyticsResponseType } from "@/features/project/types/projectAnalyticsResponseType";
import AnalyticsCard from "./AnalyticsCard";
import { Separator } from "../ui/separator";

const AnalyticsPage = ({ analyticsData }: { analyticsData: ProjectAnalyticsResponseType['data'] | null }) => {

  if (!analyticsData) {
    return (
      <div className="flex items-center justify-center h-full">
        <p className="text-muted-foreground">No analytics data available.</p>
      </div>
    );
  }

  return (
    <ScrollArea className="border rounded-lg w-full white-space-nowrap shrink-0">

      <div className="w-full flex flex-row">

        <div className="flex min-w-[220px] flex-1 shrink-0 items-center">

          <AnalyticsCard
            title="Total Tasks"
            value={analyticsData.taskCountForThisMonth}
            variant={analyticsData.countDifference > 0 ? "inc" : "desc"}
            increaseValue={analyticsData.countDifference}
          />

          <Separator orientation="vertical" />

        </div>

        <div className="flex min-w-[220px] flex-1 shrink-0 items-center">

          <AnalyticsCard
            title="Assigned Tasks"
            value={analyticsData.assignedTaskCountForThisMonth}
            variant={analyticsData.assignedCountDifference > 0 ? "inc" : "desc"}
            increaseValue={analyticsData.assignedCountDifference}
          />

          <Separator orientation="vertical" />

        </div>

        <div className="flex min-w-[220px] flex-1 shrink-0 items-center">

          <AnalyticsCard
            title="Completed Tasks"
            value={analyticsData.completedTaskCountForThisMonth}
            variant={analyticsData.completedCountDifference > 0 ? "inc" : "desc"}
            increaseValue={analyticsData.completedCountDifference}
          />

          <Separator orientation="vertical" />

        </div>

        <div className="flex min-w-[220px] flex-1 shrink-0 items-center">

          <AnalyticsCard
            title="Overdue Tasks"
            value={analyticsData.overdueTaskCountForThisMonth}
            variant={analyticsData.overdueCountDifference > 0 ? "inc" : "desc"}
            increaseValue={analyticsData.overdueCountDifference}
          />

          <Separator orientation="vertical" />

        </div>

        <div className="flex min-w-[220px] flex-1 shrink-0 items-center">

          <AnalyticsCard
            title="Incomplete Tasks"
            value={analyticsData.incompletedTaskCountForThisMonth}
            variant={analyticsData.incompletedCountDifference > 0 ? "inc" : "desc"}
            increaseValue={analyticsData.incompletedCountDifference}
          />

          <Separator orientation="vertical" />

        </div>

      </div>

      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  )

}

export default AnalyticsPage
