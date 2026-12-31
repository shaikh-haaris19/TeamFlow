"use client"

import { useEffect, useState } from "react";
import { TaskContext } from "./taskContext";

import useWorkspaceId from "@/features/workspace/hooks/use-workspace-id";
import useProjectId from "@/features/project/hooks/use-project-id";

import useTaskFilters from "../hooks/use-task-filters";
import { FetchTaskItemType, FetchTasksApiResponseType } from "../types/fetchTasksApiResponseType";
import { Member } from "@/features/member/types/member";
import { Project } from "@/features/project/types/project";
import { Task } from "@/features/task/types/task";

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

    const [membersLoading, setMembersLoading] = useState(false);
    const [members, setMembers] = useState<Member[]>([])

    const [projectsLoading, setProjectsLoading] = useState(false);
    const [projects, setProjects] = useState<Project[]>([])

    const [tasks, setTasks] = useState<FetchTaskItemType[]>([]);
    const [loading, setLoading] = useState(false);

    const [taskDetails, setTaskDetails] = useState<Task | null>(null);
    const [taskLoading, setTaskLoading] = useState(false);

    const [{
        assigneeId,
        status,
        search,
        dueDate,
        projectId: ProjectIdFilter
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

    // FETCH ALL PROJECTS
    const fetchProjects = async () => {
        setProjectsLoading(true)

        try {

            const { data: ProjectsData } = await axios.get(`/api/workspaces/${workspaceId}/projects`)

            if (ProjectsData.success) {
                setProjects(ProjectsData.projects)
            }

        } catch (error) {

            console.error("Error fetching projects:", error)
            toast.add({
                type: "error",
                description: "An error occurred while fetching projects.",
            })

        } finally {
            setProjectsLoading(false)
        }

    }

    const memberOptions = members?.map((member) => ({
        id: member.workspaceMemberId,
        name: member.firstName + " " + member.lastName,
        userId: member.userId
    }))

    const projectOptions = projects?.map((project) => ({
        projectId: project.projectId,
        name: project.name,
        imageUrl: project.imageUrl
    }))


    // FETCH ALL TASKS
    const fetchTasks = async () => {

        setLoading(true)

        try {

            // IF FETCHING TASKS FOR A SPECIFIC PROJECT ? 
            // USE THE /projects/{projectId}/tasks ENDPOINT : 
            // OTHERWISE, USE THE /my-tasks ENDPOINT

            const url = projectId ?
                `/api/workspaces/${workspaceId}/projects/${projectId}/tasks` :
                `/api/workspaces/${workspaceId}/my-tasks`;

            const { data }: { data: FetchTasksApiResponseType } = await axios.get(url, {
                params: {
                    assigneeId: assigneeId ?? undefined,
                    status: status ?? undefined,
                    search: search ?? undefined,
                    dueDate: dueDate ?? undefined,
                    projectId: ProjectIdFilter ?? undefined,
                }
            })

            setTasks(data.tasks)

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


    // FETCH INDIVIDUAL TASK DETAILS
    const fetchTaskDetails = async (workspaceId: string, projectId: string, taskId: string) => {

        setTaskLoading(true)

        try {

            const { data }: { data: { success: boolean; taskDetails: Task } } = await axios.get(`/api/workspaces/${workspaceId}/projects/${projectId}/tasks/${taskId}`)

            if (data.success) {
                setTaskDetails(data.taskDetails)
            }

        } catch (error) {

            console.error("Error fetching task details:", error);
            toast.add({
                type: "error",
                description: "An error occurred while fetching task details.",
            });

        } finally {
            setTaskLoading(false);
        }

    };


    // FETCH MEMBERS ASSOCIATED WITH THE WORKSPACE
    useEffect(() => {

        const fetchData = async () => {
            await Promise.all([fetchMembers(), fetchProjects()]);
        }

        fetchData();

    }, [workspaceId]);


    // FETCH TASKS BASED ON FILTERS
    useEffect(() => {
        fetchTasks()
    }, [workspaceId, projectId, assigneeId, status, search, dueDate, ProjectIdFilter]);


    return (
        <TaskContext.Provider

            value={{

                tasks,
                loading,

                members,
                membersLoading,

                projects,
                projectsLoading,

                memberOptions,
                projectOptions,

                fetchTasks,
                onDeleteTask,

                taskLoading,
                fetchTaskDetails,
                taskDetails,

            }}

        >

            {children}

        </TaskContext.Provider>
    );

}
