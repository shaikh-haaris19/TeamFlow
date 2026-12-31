
import WorkSpaceMemberAvatar from '@/features/member/components/WorkSpaceMemberAvatar';
import OverViewProperty from './OverViewProperty';
import TaskDate from './TaskDate';

import { snakeCaseToTitleCase } from '@/lib/snakeCaseToTitleCase';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { PencilIcon } from 'lucide-react';

import { Task } from '../types/task';
import { useEditTaskModal } from '../hooks/use-edit-task-modal';

interface TaskOverViewProps {
    taskDetails: Task;
}

const TaskOverView = ({ taskDetails }: TaskOverViewProps) => {

    const { openModal } = useEditTaskModal()

    return (
        <div className="flex flex-col gap-y-4 col-span-1">

            <div className="bg-muted rounded-lg p-4">

                <div className="flex items-center justify-between">
                    <p className="text-lg font-semibold">Overview</p>
                    <Button size="sm" variant="outline" className="mt-2" onClick={() => openModal(taskDetails.id)}>
                        <PencilIcon className="size-4 mr-2" />
                        Edit
                    </Button>
                </div>

                <Separator className="my-4" />

                <div className="flex flex-col gap-y-6">

                    {/* ASSIGNEE */}
                    <OverViewProperty label="Assignee">

                        <WorkSpaceMemberAvatar
                            name={taskDetails.assignee!}
                            className="size-8 rounded-full"
                        />
                        <p className="text-sm font-medium">
                            {taskDetails.assignee!}
                        </p>

                    </OverViewProperty>

                    {/* DUE DATE */}
                    <OverViewProperty label="Due Date">
                        <TaskDate dueDate={taskDetails.dueDate} className="text-sm font-medium" />
                    </OverViewProperty>

                    {/* STATUS */}
                    <OverViewProperty label="Status">
                        <Badge variant={taskDetails.status}>
                            {snakeCaseToTitleCase(taskDetails.status)}
                        </Badge>
                    </OverViewProperty>

                </div>

            </div>

        </div>
    )
}

export default TaskOverView
