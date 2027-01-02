"use client"

import { createContext, useContext } from "react";

import { Project } from "@/features/project/types/project";
import { ProjectAnalyticsResponseType } from "@/features/project/types/projectAnalyticsResponseType";

import { Task } from "../types/task";
import type { FetchTaskItemType } from "../types/fetchTasksApiResponseType";

import type { Member } from "@/features/member/types/member";

interface TaskContextType {

    tasks: FetchTaskItemType[];
    loading: boolean;
    
    membersLoading: boolean;
    fetchMembers: () => Promise<void>;
    members: Member[]; 
    
    projectsLoading: boolean;
    fetchProjects: () => Promise<void>;
    projects: Project[]; 
    
    memberOptions: { id: string; name: string; userId: string }[];
    projectOptions: { projectId: string; name: string; imageUrl: string | undefined | null }[];
    
    fetchTasks: () => Promise<void>;
    onDeleteTask: (taskId: string) => Promise<void>;
    
    taskLoading: boolean;
    fetchTaskDetails: (workspaceId: string, projectId: string, taskId: string) => Promise<void>;
    taskDetails: Task | null;

    isFetchingAnalytics: boolean;
    fetchProjectAnalytics: () => Promise<void>;
    projectAnalytics: ProjectAnalyticsResponseType['data'] | null;

}

export const TaskContext = createContext<TaskContextType | null>(null);

export const useTaskContext = () => {
    const context = useContext(TaskContext);

    if (!context) {
        throw new Error("useTaskContext must be used within TaskProvider");
    }

    return context;
};