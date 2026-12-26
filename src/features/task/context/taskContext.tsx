"use client"

import { createContext, useContext } from "react";
import type { FetchTaskItemType } from "../types/fetchTasksApiResponseType";
import type { Member } from "@/features/member/types/member";

interface TaskContextType {
    tasks: FetchTaskItemType[];
    loading: boolean;
    members: Member[]; 
    membersLoading: boolean;
    memberOptions: { id: string; name: string; userId: string }[];
    fetchTasks: () => Promise<void>;
    onDeleteTask: (taskId: string) => Promise<void>;
}

export const TaskContext = createContext<TaskContextType | null>(null);

export const useTaskContext = () => {
    const context = useContext(TaskContext);

    if (!context) {
        throw new Error("useTaskContext must be used within TaskProvider");
    }

    return context;
};