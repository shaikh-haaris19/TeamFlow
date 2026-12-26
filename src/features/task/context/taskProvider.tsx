"use client"

import { useEffect, useState } from "react";
import { TaskContext } from "./taskContext";

import useWorkspaceId from "@/features/workspace/hooks/use-workspace-id";
import useProjectId from "@/features/project/hooks/use-project-id";

import useTaskFilters from "../hooks/use-task-filters";
import { FetchTaskItemType, FetchTasksApiResponseType } from "../types/fetchTasksApiResponseType";
import { Member } from "@/features/member/types/member";

import { toast } from "@/components/ui/toast";

import axios from "axios";

interface TaskProviderProps {
    children: React.ReactNode;
}

export function TaskProvider({
    children,
}: TaskProviderProps) {

    const workspaceId = useWorkspaceId()
    const projectId = useProjectId()

    const [members, setMembers] = useState<Member[]>([])
    const [tasks, setTasks] = useState<FetchTaskItemType[]>([]);
    const [loading, setLoading] = useState(false);
    const [membersLoading, setMembersLoading] = useState(false);

    const [{
        assigneeId,
        status,
        search,
        dueDate
    }] = useTaskFilters()



    // FETCH ALL MEMBERS
    const fetchMembers = async () => {
        setMembersLoading(true)

        try {

            const { data: MembersData } = await axios.get(`/api/workspaces/${workspaceId}/members`)

            if (MembersData.success) {
                setMembers(MembersData.workspaceMembers)
            }

        } catch (error) {

            console.error("Error fetching members:", error)
            toast.add({
                type: "error",
                description: "An error occurred while fetching members.",
            })

        } finally {
            setMembersLoading(false)
        }

    }

    const memberOptions = members?.map((member) => ({
        id: member.workspaceMemberId,
        name: member.firstName + " " + member.lastName,
        userId: member.userId
    }))


    // FETCH ALL TASKS
    const fetchTasks = async () => {

        setLoading(true)

        try {

            const { data }: { data: FetchTasksApiResponseType } = await axios.get(`/api/workspaces/${workspaceId}/projects/${projectId}/tasks`, {
                params: {
                    assigneeId: assigneeId ?? undefined,
                    status: status ?? undefined,
                    search: search ?? undefined,
                    dueDate: dueDate ?? undefined
                }
            })

            setTasks(data.tasks)
            console.log("Fetched tasks Details:", data.tasks)

        } catch (error) {
            console.error("Error fetching tasks:", error);

            if (axios.isAxiosError(error)) {

                toast.add({
                    type: "Error",
                    description: error.response?.data?.message,
                });

            } else {

                toast.add({
                    type: "Error",
                    description: "An unexpected error occurred. Please try again.",
                });

            }

        } finally {
            setLoading(false);
        }

    }

    // Delete Task
    const onDeleteTask = async (taskId: string) => {
        setTasks((prevTasks) => prevTasks.filter((task) => task.task.id !== taskId));
    };

    // FETCH MEMBERS ASSOCIATED WITH THE WORKSPACE
    useEffect(() => {
        fetchMembers()
    }, [workspaceId]);


    // FETCH TASKS BASED ON FILTERS
    useEffect(() => {
        fetchTasks()
    }, [workspaceId, projectId, assigneeId, status, search, dueDate])


    return (
        <TaskContext.Provider

            value={{
                tasks,
                loading,
                members,
                membersLoading,
                memberOptions,
                fetchTasks,
                onDeleteTask
            }}

        >

            {children}

        </TaskContext.Provider>
    );

}
