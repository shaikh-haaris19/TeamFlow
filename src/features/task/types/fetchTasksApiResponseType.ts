import { Task } from "./task";

export type FetchTaskItemType = {

    task: Task;

    workspace: {
        id: string;
        name: string;
    };

    project: {
        id: string;
        name: string;
        imageUrl: string;
    };

    assignee: {
        id: string;
        firstName: string;
        lastName: string;
        email: string;
    };

};

export type FetchTasksApiResponseType = {
    success: boolean;
    message: string;
    tasks: FetchTaskItemType[];
};