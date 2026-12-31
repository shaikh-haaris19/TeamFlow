"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"

import { useTaskContext } from "../context/taskContext"
import { useEditTaskModal } from "../hooks/use-edit-task-modal"

import { UpdateTaskSchema } from "../schema/taskSchema"
import WorkSpaceMemberAvatar from "@/features/member/components/WorkSpaceMemberAvatar"

import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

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

import { TaskStatus } from "../types/taskStatus"
import DatePicker from "@/components/shared/DatePicker"

import { format } from "date-fns"

import axios from "axios"

interface UpdateProjectFormProps {
    onCancel?: () => void;
    initialValues: {
        taskId: string;
        name: string;
        description?: string;
        workspaceId: string;
        projectId: string;
        status: TaskStatus;
        assignedId: string;
        dueDate: string;
    };
    memberOptions: {
        id: string;
        name: string;
        userId: string;
    }[];
}

const EditTaskForm = ({ onCancel, initialValues, memberOptions }: UpdateProjectFormProps) => {

    const router = useRouter()

    const { fetchTaskDetails } = useTaskContext()
    const { closeModal } = useEditTaskModal()

    const [loading, setLoading] = useState(false)

    const form = useForm<z.infer<typeof UpdateTaskSchema>>({
        resolver: zodResolver(UpdateTaskSchema),
        defaultValues: {
            taskId: initialValues.taskId,
            name: initialValues.name,
            description: initialValues.description,
            workspaceId: initialValues.workspaceId,
            projectId: initialValues.projectId,
            status: initialValues.status,
            assignedId: initialValues.assignedId,
            dueDate: initialValues.dueDate ? new Date(initialValues.dueDate) : undefined,
        },
    })

    // HANDLE FORM SUBMISSION
    const onSubmit = async (formData: z.infer<typeof UpdateTaskSchema>) => {

        setLoading(true)

        try {

            const reqBody = {
                name: formData.name,
                description: formData.description,
                status: formData.status,
                assignedId: formData.assignedId,
                dueDate: formData.dueDate ? format(formData.dueDate, "yyyy-MM-dd") : undefined
            }

            const { data } = await axios.patch(`/api/workspaces/${initialValues.workspaceId}/projects/${initialValues.projectId}/tasks?taskId=${initialValues.taskId}`, reqBody)

            if (data.success) {

                toast.add({
                    type: "success",
                    description: data.message,
                })

                closeModal()
                await fetchTaskDetails(initialValues.workspaceId, initialValues.projectId, initialValues.taskId)
                await fetchTaskDetails(initialValues.workspaceId, initialValues.projectId, initialValues.taskId)

            }

        } catch (error) {

            console.error("Error updating task:", error);

            toast.add({
                type: "error",
                description: "An error occurred while updating the task.",
            })

        } finally {
            setLoading(false)
        }


    }

    return (

        <div className="flex flex-col gap-y-4">


            {/* EDIT WORKSPACE FORM TO UPDATE EXISTING WORKSPACE PROFILE-IMAGE & NAME */}
            <Card className="w-full h-full border-none shadow-none">

                <div className="flex items-center justify-start mx-2 space-y-0">
                    <Button size="sm" variant="ghost"
                        onClick={
                            onCancel ? onCancel : () => router.push(`/workspaces/${initialValues.workspaceId}/projects/${initialValues.projectId}`)
                        }>
                        &larr; Back
                    </Button>
                </div>
                <CardHeader className="flex flex-col items-center gap-x-4 p-7 space-y-0">
                    <CardTitle className="text-xl font-semibold">Update Task</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">
                        Update your task details.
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



                            {/* TASK ASSIGNEE */}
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
                            <Button disabled={loading} onClick={onCancel} className={cn(!onCancel && "invisible")} variant="destructive">
                                Cancel
                            </Button>
                            <Button disabled={loading} variant="primary" type="submit">
                                Save Changes
                            </Button>
                        </div>

                    </form>
                </CardContent>

            </Card>


        </div>
    )
}

export default EditTaskForm
