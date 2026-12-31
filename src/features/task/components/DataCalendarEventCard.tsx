import React from 'react'
import { useRouter } from 'next/navigation';

import useWorkSpaceId from '@/features/workspace/hooks/use-workspace-id';
import WorkSpaceMemberAvatar from '@/features/member/components/WorkSpaceMemberAvatar';

import { cn } from '@/lib/utils';

import { TaskStatus } from '../types/taskStatus';

interface EventCardProps {
    id: string;
    title: string;
    assignee: string;
    status: TaskStatus;
}

const statusColors: Record<TaskStatus, string> = {
    "BACKLOG": "border-l-pink-500",
    "TODO": "border-l-red-500",
    "IN_PROGRESS": "border-l-yellow-500",
    "IN_REVIEW": "border-l-blue-500",
    "DONE": "border-l-emerald-500",
};

const EventCard = ({ id, title, assignee, status }: EventCardProps) => {

    const router = useRouter();
    const workspaceId = useWorkSpaceId();

    const onClick = (e : React.MouseEvent<HTMLDivElement>) => {

        e.stopPropagation();
        router.push(`/workspaces/${workspaceId}/tasks/${id}`)

    }

    return (
        <div className="px-2">

            <div className={cn(
                "p-2 text-xs bg-white text-primary border rounded-md border-l-4 flex flex-col gap-y-2 cursor-pointer hover:opacity-75 transition",
                statusColors[status]
            )} onClick={onClick}>

                <p>{title}</p>
                <div className="flex items-center gap-x-2">
                    <WorkSpaceMemberAvatar name={assignee} className="size-6" />
                    <div className="size-1 bg-gray-300 rounded-full" />
                    <span className="text-xs font-medium">{assignee}</span>
                </div>

            </div>
        </div>
    )
}

export default EventCard
