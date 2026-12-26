import { z } from "zod";

export const createTaskSchema = z.object({

    name: z.string().min(1, { message: "Task Name is required" }),

    description: z.string().optional(),

    status: z.enum(["BACKLOG", "TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"], { message: "Please select a status" }),

    workspaceId: z.string().trim().min(1, { message: "Workspace ID is required" }),

    projectId: z.string().trim().min(1, { message: "Project ID is required" }),

    assignedId: z.string().trim().min(1, { message: "Assigned ID is required" }),

    dueDate: z.date({ message: "Please Select a Due Date" })

})

export const UpdateTaskSchema = z.object({

    taskId: z.string(),

    name: z.string().min(1, { message: "Task Name is required" }).optional(),

    description: z.string().optional(),

    status: z.enum(["BACKLOG", "TODO", "IN_PROGRESS", "IN_REVIEW", "DONE"], { message: "Please select a valid status" }).optional(),

    workspaceId: z.string().trim().min(1, { message: "Workspace ID is required" }).optional(),

    projectId: z.string().trim().min(1, { message: "Project ID is required" }).optional(),

    assignedId: z.string().trim().min(1, { message: "Assigned ID is required" }).optional(),

    dueDate: z.date({ message: "Please Select a Due Date" }).optional()

})

