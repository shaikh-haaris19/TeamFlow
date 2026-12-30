import { TaskStatus } from "./taskStatus";

export type Task = {
    id: string;
    name: string;
    description?: string;
    status: TaskStatus;
    workspaceId: string;
    projectId: string;
    assignedId: string;
    dueDate: string;
    position: number;
    assignee?: string;
    ProjectName?: string;
    ProjectImgUrl?: string | null;
}