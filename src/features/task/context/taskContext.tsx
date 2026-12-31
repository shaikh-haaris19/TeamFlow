"use client"

import { createContext, useContext } from "react";
import type { FetchTaskItemType } from "../types/fetchTasksApiResponseType";
import type { Member } from "@/features/member/types/member";
import { Project } from "@/features/project/types/project";
import { Task } from "../types/task";

interface TaskContextType {

    tasks: FetchTaskItemType[];
    loading: boolean;
    
    members: Member[]; 
    membersLoading: boolean;
    
    projects: Project[]; 
    projectsLoading: boolean;
    
    memberOptions: { id: string; name: string; userId: string }[];
    projectOptions: { projectId: string; name: string; imageUrl: string | undefined | null }[];
    
    fetchTasks: () => Promise<void>;
    onDeleteTask: (taskId: string) => Promise<void>;
    
    taskLoading: boolean;
    fetchTaskDetails: (workspaceId: string, projectId: string, taskId: string) => Promise<void>;
    taskDetails: Task | null;

}

export const TaskContext = createContext<TaskContextType | null>(null);

export const useTaskContext = () => {
    const context = useContext(TaskContext);

    if (!context) {
        throw new Error("useTaskContext must be used within TaskProvider");
    }

    return context;
};