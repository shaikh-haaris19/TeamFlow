
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@/components/ui/button";
import { ExternalLinkIcon, MoreVertical, PencilIcon, TrashIcon } from "lucide-react";

interface TaskActionsProps {
    id: string;
    projectId: string;
}

const TaskActions = ({ id, projectId }: TaskActionsProps) => {
    return (
        <div className="flex justify-end">

            <DropdownMenu modal={false}>

                <DropdownMenuTrigger
                    render={<Button variant="ghost" className="size-8 p-0" />}
                >
                    <MoreVertical className="size-4" />
                </DropdownMenuTrigger>

                <DropdownMenuContent align="end" className="w-48">

                    <DropdownMenuItem onClick={() => { }} disabled={false} className="font-medium p-2.5">

                        <ExternalLinkIcon className="size-4 mr-2 stroke-2" />
                        Task Details

                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={() => { }} disabled={false} className="font-medium p-2.5">

                        <PencilIcon className="size-4 mr-2 stroke-2" />
                        Edit Task

                    </DropdownMenuItem>

                    <DropdownMenuItem onClick={() => { }} disabled={false} className="text-amber-700 focus:text-amber-700 font-medium p-2.5">

                        <TrashIcon className="size-4 mr-2 stroke-2" />
                        Delete Task

                    </DropdownMenuItem>

                </DropdownMenuContent>
            </DropdownMenu  >

        </div>
    )
}

export default TaskActions
