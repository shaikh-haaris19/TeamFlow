'use client'

import { useEffect } from "react"

import useWorkSpaceId from "@/features/workspace/hooks/use-workspace-id"
import useProjectId from "@/features/project/hooks/use-project-id"
import useTaskId from "@/features/task/hooks/use-task-id"

import { useTaskContext } from "@/features/task/context/taskContext"
import TaskBreadCrumbs from "@/features/task/components/TaskBreadCrumbs"
import TaskOverView from "@/features/task/components/TaskOverView"
import TaskDescription from "@/features/task/components/TaskDescription"


import { Loader } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import PageError from "@/components/PageError"

const TaskDetailsPageClient = () => {

  const workspaceId = useWorkSpaceId()
  const projectId = useProjectId()
  const taskId = useTaskId()

  const { taskLoading, fetchTaskDetails, taskDetails } = useTaskContext()

  useEffect(() => {

    if (workspaceId && projectId && taskId) {
      fetchTaskDetails(workspaceId, projectId, taskId)
    }

  }, [workspaceId, projectId, taskId])

  if (taskLoading) {
    return (

      <div className="flex items-center justify-center h-full">
        <Loader className="animate-spin size-6 text-muted-foreground" />
      </div>

    );
  }

  if (!taskDetails) {
    return (

      <PageError message="Task not found." />

    )
  }

  return (

    <div className="flex flex-col">

      <TaskBreadCrumbs taskDetails={taskDetails} />

      <Separator className="my-6" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <TaskOverView taskDetails={taskDetails} />
        <TaskDescription taskDetails={taskDetails} />

      </div>

    </div>

  )
}

export default TaskDetailsPageClient
