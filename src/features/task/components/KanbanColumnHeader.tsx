"use client"

import { snakeCaseToTitleCase } from "@/lib/snakeCaseToTitleCase";
import { TaskStatus } from "../types/taskStatus";

import {
    CircleCheckIcon,
    CircleDashedIcon,
    CircleDotDashedIcon,
    CircleDotIcon,
    CircleIcon,
} from "lucide-react";

interface KanbanColumnHeaderProps {
    title: string;
    tasksCount: number;
}

const statusIcons: Record<string, React.ReactNode> = {

    [TaskStatus.BACKLOG]: <CircleDashedIcon className="size-4.5 text-pink-400" />,
    [TaskStatus.TODO]: <CircleIcon className="size-4.5 text-red-400" />,
    [TaskStatus.IN_PROGRESS]: <CircleDotDashedIcon className="size-4.5 text-yellow-400" />,
    [TaskStatus.IN_REVIEW]: <CircleDotIcon className="size-4.5 text-blue-400" />,
    [TaskStatus.DONE]: <CircleCheckIcon className="size-4.5 text-emerald-400" />,

}

const KanbanColumnHeader = ({ title, tasksCount }: KanbanColumnHeaderProps) => {

    const icon = statusIcons[title]

    return (
        <div className="flex items-center gap-x-2 p-2">

            {icon}

            <h2 className="text-sm font-medium">
                {snakeCaseToTitleCase(title)}
            </h2>

            <div className="size-5 flex items-center justify-center rounded-md bg-neutral-200 text-xs text-neutral-700 font-medium">
                {tasksCount}
            </div>

        </div>
    )
}

export default KanbanColumnHeader
