"use client"

import TaskActions from "./TaskActions";
import TaskDate from "./TaskDate";

import WorkSpaceMemberAvatar from "@/features/member/components/WorkSpaceMemberAvatar";
import ProjectAvatar from "@/features/project/components/ProjectAvatar";

import { Separator } from "@/components/ui/separator";

import { type Task } from "../types/task";

interface KanbanCardProps {
  task: Task;
}

const KanbanCard = ({ task }: KanbanCardProps) => {

  return (
    <div className="bg-white p-2 mb-2 rounded shadow-sm space-y-3">

      <div className="flex items-center justify-between gap-x-2">

        <p className="text-sm line-clamp-2 font-medium ml-2">{task.name}</p>
        <TaskActions id={task.id} workspaceId={task.workspaceId} projectId={task.projectId} />

      </div>

      <Separator />

      <div className="flex items-center gap-x-2">
        <WorkSpaceMemberAvatar name={task.assignee ?? "Unassigned"} className="size-8" />
        <div className="size-1 rounded-full bg-neutral-300" />
        <TaskDate dueDate={task.dueDate} className="text-xs" />
      </div>

      <div className="flex items-center gap-x-2 ml-2">
        <ProjectAvatar name={task.ProjectName!} imageUrl={task.ProjectImgUrl ?? undefined} className="text-xs" />
        <span className="text-xs font-medium">{task.ProjectName!}</span>
      </div>

    </div>
  )
}

export default KanbanCard
