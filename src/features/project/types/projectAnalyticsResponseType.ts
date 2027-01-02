
export type ProjectAnalyticsResponseType = {

    success: boolean;

    data: {

        taskCountForThisMonth: number;
        taskCountForLastMonth: number;
        countDifference: number;

        assignedTaskCountForThisMonth: number;
        assignedTaskCountForLastMonth: number;
        assignedCountDifference: number;

        incompletedTaskCountForThisMonth: number;
        incompletedTaskCountForLastMonth: number;
        incompletedCountDifference: number;

        completedTaskCountForThisMonth: number;
        completedTaskCountForLastMonth: number;
        completedCountDifference: number;

        overdueTaskCountForThisMonth: number;
        overdueTaskCountForLastMonth: number;
        overdueCountDifference: number;

    }

}