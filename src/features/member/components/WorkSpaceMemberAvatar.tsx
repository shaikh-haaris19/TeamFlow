"use client"

import { cn } from "@/lib/utils"
import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar"

interface WorkSpaceMemberAvatarProps {
    name: string;
    className?: string;
}

const WorkSpaceMemberAvatar = ({ name, className }: WorkSpaceMemberAvatarProps) => {

    return (
        <Avatar className={cn("size-10 rounded-full", className)}>
            <AvatarFallback className="bg-neutral-200 font-medium text-neutral-500 flex items-center justify-center">
                {name[0].toUpperCase()}  
            </AvatarFallback>
        </Avatar>
    )

}

export default WorkSpaceMemberAvatar
