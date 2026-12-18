"use client"
import Image from "next/image";

import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar"

interface WorkSpaceProps {
    name: string;
    imageUrl?: string;
}

const WorkSpace = ({ name, imageUrl }: WorkSpaceProps) => {

    if (imageUrl) {
        return (
            <div className="size-10 relative rounded-md overflow-hidden">
                <Image src={imageUrl} alt={name} fill className="object-cover" />
            </div>
        )
    }

    return (
        <Avatar className="size-10 rounded-md">
            <AvatarFallback className="text-white bg-blue-600 font-semibold text-lg uppercase rounded-md">
                {name[0]}
            </AvatarFallback>
        </Avatar>
    )

}

export default WorkSpace
