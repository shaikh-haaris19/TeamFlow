"use client"
import Image from "next/image";

import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar"

interface WorkSpaceProjectAvatarProps {
    name: string;
    imageUrl?: string;
}

const ProjectAvatar = ({ name, imageUrl }: WorkSpaceProjectAvatarProps) => {

    if (imageUrl) {
        return (
            <div className="size-5 relative rounded-md overflow-hidden">
                <Image src={imageUrl} alt={name} fill className="object-cover" />
            </div>
        )
    }

    return (
        <Avatar className="size-5 rounded-md">
            <AvatarFallback className="text-white bg-blue-600 font-semibold text-sm uppercase rounded-md">
                {name[0]}
            </AvatarFallback>
        </Avatar>
    )

}

export default ProjectAvatar
