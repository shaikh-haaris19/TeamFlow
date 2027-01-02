"use client"

import { useTaskContext } from "../context/taskContext";
import { useCreateTaskModal } from "../hooks/use-create-task-modal";
import WorkSpaceMemberAvatar from "@/features/member/components/WorkSpaceMemberAvatar"
import ProjectAvatar from "@/features/project/components/ProjectAvatar";

import useWorkSpaceId from "@/features/workspace/hooks/use-workspace-id"
import useProjectId from "@/features/project/hooks/use-project-id"

import { createTaskSchema } from "../schema/taskSchema"
import { TaskStatus } from "../types/taskStatus"

import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import DatePicker from "@/components/shared/DatePicker"
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import {
    Field,
    FieldError,
    FieldLabel,
} from "@/components/ui/field"

import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"


import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { toast } from "@/components/ui/toast"

import { format } from "date-fns";

import axios from "axios"

interface CreateTaskFormProps {

    onCancel?: () => void;

    memberOptions: {
        id: string;
        name: string;
        userId: string;
    }[];

    projectOptions: {
        projectId: string;
        name: string;
        imageUrl: string | undefined | null;
    }[];

}

const CreateTaskForm = ({ onCancel, memberOptions, projectOptions }: CreateTaskFormProps) => {

    const { fetchTasks, fetchProjectAnalytics } = useTaskContext()

    const { closeModal } = useCreateTaskModal()

    const workspaceId = useWorkSpaceId()
    const projectId = useProjectId()

    const form = useForm<z.infer<typeof createTaskSchema>>({
        resolver: zodResolver(createTaskSchema),
        defaultValues: {
            workspaceId,
            projectId: projectId,
            name: "",
            description: "",
            assignedId: "",
            dueDate: undefined,
            status: undefined
        },
    })

    // HANDLE FORM SUBMISSION
    const onSubmit = async (formData: z.infer<typeof createTaskSchema>) => {

        try {

            const reqBody = {
                name: formData.name,
                description: formData.description,
                status: formData.status,
                assignedId: formData.assignedId,
                dueDate: format(formData.dueDate, "yyyy-MM-dd")
            }


            const { data } = await axios.post(`/api/workspaces/${workspaceId}/projects/${formData.projectId}/tasks`, reqBody);

            if (data.success) {

                toast.add({
                    type: "success",
                    description: data.message || "Workspace created successfully.",
                })

                form.reset();
                closeModal();
                await fetchTasks();
                await fetchProjectAnalytics();

            }

        } catch (error) {

            console.error("Error creating task:", error);

            toast.add({
                type: "error",
                description: "An error occurred while creating the task.",
            })

        }

    }

    return (
        <Card className="w-full h-full border-none shadow-none">

            <CardHeader className="flex-col p-7">
                <CardTitle className="text-xl font-semibold">Create Task</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                    Create a new Task
                </CardDescription>
            </CardHeader>

            <div className="px-7">
                <Separator />
            </div>

            <CardContent className="p-7">
                <form onSubmit={form.handleSubmit(onSubmit)}>

                    <div className="flex flex-col gap-y-4">

                        {/* TASK NAME */}
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name} className="text-sm pl-1 font-semibold">
                                        Task Name
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        aria-invalid={fieldState.invalid}
                                        placeholder="My Task"
                                        autoComplete="off"
                                    />
                                    {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* TASK DESCRIPTION */}
                        <Controller
                            name="description"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name} className="text-sm pl-1 font-semibold">
                                        Task Description
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        aria-invalid={fieldState.invalid}
                                        placeholder="Task Description"
                                        autoComplete="off"
                                    />
                                    {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                        {/* TASK DUE DATE */}
                        <Controller
                            name="dueDate"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name} className="text-sm pl-1 font-semibold">
                                        Task Due Date
                                    </FieldLabel>

                                    <DatePicker
                                        selectedDate={field.value}
                                        onDateChange={(date) => field.onChange(date)}
                                        placeholder="Select a due date"
                                    />

                                    {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />



                        {/* TASK ASSIGNEE ID */}
                        <Controller
                            name="assignedId"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name} className="text-sm pl-1 font-semibold">
                                        Task Assignee
                                    </FieldLabel>

                                    <Select
                                        value={field.value}
                                        onValueChange={(value) => field.onChange(value)}
                                    >

                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a Assignee">
                                                {memberOptions.find(
                                                    (member) => member.userId === field.value
                                                )?.name}
                                            </SelectValue>
                                        </SelectTrigger>

                                        <SelectContent>
                                            {
                                                memberOptions.map((member) => (
                                                    <SelectItem key={member.id} value={member.userId}>
                                                        <div className="flex items-center gap-x-2">
                                                            <WorkSpaceMemberAvatar className="size-6" name={member.name} />
                                                            {member.name}
                                                        </div>
                                                    </SelectItem>
                                                ))
                                            }
                                        </SelectContent>

                                    </Select>

                                    {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />


                        {/* TASK PROJECT */}
                        <Controller
                            name="projectId"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name} className="text-sm pl-1 font-semibold">
                                        Task Project
                                    </FieldLabel>

                                    <Select
                                        value={field.value}
                                        onValueChange={(value) => field.onChange(value)}
                                    >

                                        <SelectTrigger>
                                            <SelectValue placeholder="Select a Project">
                                                {projectOptions.find(
                                                    (project) => project.projectId === field.value
                                                )?.name}
                                            </SelectValue>
                                        </SelectTrigger>

                                        <SelectContent>
                                            {
                                                projectOptions.map((project) => (
                                                    <SelectItem key={project.projectId} value={project.projectId}>
                                                        <div className="flex items-center gap-x-2">
                                                            <ProjectAvatar className="size-6" name={project.name} imageUrl={project.imageUrl} />
                                                            {project.name}
                                                        </div>
                                                    </SelectItem>
                                                ))
                                            }
                                        </SelectContent>

                                    </Select>

                                    {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />


                        {/* TASK STATUS */}
                        <Controller
                            name="status"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name} className="text-sm pl-1 font-semibold">
                                        Task Status
                                    </FieldLabel>

                                    <Select
                                        value={field.value ?? ""}
                                        onValueChange={(value) => field.onChange(value)}
                                    >

                                        <SelectTrigger>
                                            <SelectValue placeholder="Select Status" />
                                        </SelectTrigger>

                                        <SelectContent>
                                            <SelectItem value={TaskStatus.BACKLOG}>Backlog</SelectItem>
                                            <SelectItem value={TaskStatus.TODO}>ToDo</SelectItem>
                                            <SelectItem value={TaskStatus.IN_PROGRESS}>In Progress</SelectItem>
                                            <SelectItem value={TaskStatus.IN_REVIEW}>In Review</SelectItem>
                                            <SelectItem value={TaskStatus.DONE}>Done</SelectItem>
                                        </SelectContent>

                                    </Select>

                                    {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />

                    </div>

                    <Separator className="my-7" />

                    <div className="flex items-center justify-between gap-2">
                        <Button onClick={onCancel} className={cn(!onCancel && "invisible")} variant="destructive">
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                            Create Task
                        </Button>
                    </div>

                </form>
            </CardContent>

        </Card>
    )
}

export default CreateTaskForm
