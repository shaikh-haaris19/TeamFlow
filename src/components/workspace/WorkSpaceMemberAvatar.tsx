"use client"

import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar"

interface WorkSpaceMemberAvatarProps {
    name: string;
}

const WorkSpaceMemberAvatar = ({ name }: WorkSpaceMemberAvatarProps) => {

    return (
        <Avatar className="size-10 rounded-full">
            <AvatarFallback className="bg-neutral-200 font-medium text-neutral-500 flex items-center justify-center">
                {name[0].toUpperCase() + name[1].toUpperCase()}  
            </AvatarFallback>
        </Avatar>
    )

}

export default WorkSpaceMemberAvatar
