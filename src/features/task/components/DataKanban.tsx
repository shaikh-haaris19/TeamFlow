
import { useCallback, useState, useEffect } from "react";

import KanbanColumnHeader from "./KanbanColumnHeader";
import KanbanCard from "./KanbanCard";

import {
    DragDropContext,
    Droppable,
    Draggable,
    DropResult,
} from "@hello-pangea/dnd";

import { type Task } from "../types/task";
import { TaskStatus } from "../types/taskStatus";


const boardColumns: TaskStatus[] = [
    TaskStatus.BACKLOG,
    TaskStatus.TODO,
    TaskStatus.IN_PROGRESS,
    TaskStatus.IN_REVIEW,
    TaskStatus.DONE,
]

type TaskState = {
    [TaskStatus.BACKLOG]: Task[];
    [TaskStatus.TODO]: Task[];
    [TaskStatus.IN_PROGRESS]: Task[];
    [TaskStatus.IN_REVIEW]: Task[];
    [TaskStatus.DONE]: Task[];
}

interface DataKanbanProps {
    data: Task[];
    onChange: (updates: { id: string; status: TaskStatus; position: number }[]) => void;
}

const DataKanban = ({ data, onChange }: DataKanbanProps) => {

    const [tasks, setTasks] = useState<TaskState>(() => {

        // INITIALIZE TASKS STATE WITH EMPTY ARRAYS FOR EACH STATUS
        const initialState: TaskState = {
            [TaskStatus.BACKLOG]: [],
            [TaskStatus.TODO]: [],
            [TaskStatus.IN_PROGRESS]: [],
            [TaskStatus.IN_REVIEW]: [],
            [TaskStatus.DONE]: [],
        }

        // GROUP TASKS BY STATUS 
        data.forEach((task) => {
            initialState[task.status].push(task)
        })

        // SORT TASKS BY POSITION WITHIN EACH STATUS
        Object.keys(initialState).forEach((status) => {
            initialState[status as TaskStatus].sort((a, b) => a.position - b.position)
        })

        return initialState;
    })


    const onDragEnd = useCallback((result: DropResult) => {

        // 1. Check whether the task was dropped inside a valid column.
        if (!result.destination) return;

        // 2. Extract source and destination information.
        //
        // Example:
        // source = {
        //     droppableId: "TODO",  // Column from which task was dragged
        //     index: 1              // Original task index in TODO
        // }
        //
        // destination = {
        //     droppableId: "IN_PROGRESS", // Column where task was dropped
        //     index: 2                    // New task index in IN_PROGRESS
        // }

        const { source, destination } = result;

        // 3. Identify the source and destination column statuses.
        const sourceStatus = source.droppableId as TaskStatus;
        const destinationStatus = destination.droppableId as TaskStatus;

        // 4. Store all tasks that need database updates.
        let updatesPayload: {
            id: string;
            status: TaskStatus;
            position: number;
        }[] = [];

        // 5. Update frontend state using the previous state.
        setTasks((prev) => {

            // Create a shallow copy of the previous state.
            const newTasks = { ...prev };

            // Copy the source column.
            const sourceColumn = [...newTasks[sourceStatus]];

            // Remove the dragged task from its original position.
            // splice() returns the removed task.
            const [movedTask] = sourceColumn.splice(source.index, 1);

            if (!movedTask) return prev;

            // Update the task status if it is moving to another column.
            const updatedTask = sourceStatus !== destinationStatus
                ? { ...movedTask, status: destinationStatus }
                : movedTask;

            // Update the source column after removing the task.
            newTasks[sourceStatus] = sourceColumn;

            // Copy the destination column.
            const destinationColumn = [...newTasks[destinationStatus]];

            // Insert the moved task at the new destination index.
            destinationColumn.splice(destination.index, 0, updatedTask);

            // Update the destination column in the new state.
            newTasks[destinationStatus] = destinationColumn;

            // Start preparing the database update payload.
            updatesPayload = [];

            // Add the moved task because its status and/or position changed.
            updatesPayload.push({
                id: updatedTask.id,
                status: destinationStatus,
                position: Math.min(
                    (destination.index + 1) * 1000,
                    1000000
                ),
            });

            // Recalculate positions of other tasks in the destination column.
            newTasks[destinationStatus].forEach((task, index) => {

                // Skip the moved task because it is already in the payload.
                if (task.id !== updatedTask.id) {

                    // Calculate the expected position based on array index.
                    const newPosition = Math.min(
                        (index + 1) * 1000,
                        1000000
                    );

                    // Update only if the position has actually changed.
                    if (task.position !== newPosition) {

                        updatesPayload.push({
                            id: task.id,
                            status: destinationStatus,
                            position: newPosition,
                        });

                    }

                }

            });

            // If the task moved to another column,
            // recalculate positions of the remaining source tasks.
            if (sourceStatus !== destinationStatus) {

                newTasks[sourceStatus].forEach((task, index) => {

                    // Calculate the expected position.
                    const newPosition = Math.min(
                        (index + 1) * 1000,
                        1000000
                    );

                    // Add only tasks whose positions have changed.
                    if (task.position !== newPosition) {

                        updatesPayload.push({
                            id: task.id,
                            status: sourceStatus,
                            position: newPosition,
                        });

                    }

                });

            }

            // Return the updated state to React.
            return newTasks;

        });

        // Call the onChange callback to notify parent components of the updates.
        onChange(updatesPayload);

    }, [onChange]);

    useEffect(() => {

        const newTasks: TaskState = {
            [TaskStatus.BACKLOG]: [],
            [TaskStatus.TODO]: [],
            [TaskStatus.IN_PROGRESS]: [],
            [TaskStatus.IN_REVIEW]: [],
            [TaskStatus.DONE]: [],
        }

        data.forEach((task) => {
            newTasks[task.status].push(task)
        })

        Object.keys(newTasks).forEach((status) => {
            newTasks[status as TaskStatus].sort((a, b) => a.position - b.position)
        })

        setTasks(newTasks);

    }, [data]);


    return (
        <DragDropContext onDragEnd={onDragEnd}>

            <div className="flex overflow-x-auto">

                {boardColumns.map((board) => (

                    <div key={board} className="flex-1 mx-2 bg-muted p-2 rounded-md min-w-50">

                        <KanbanColumnHeader title={board} tasksCount={tasks[board].length} />

                        <Droppable droppableId={board}>
                            {(provided) => {
                                return (

                                    <div
                                        {...provided.droppableProps}
                                        ref={provided.innerRef}
                                        className="min-h-50 py-2"
                                    >

                                        {
                                            tasks[board].map((task, index) => (

                                                <Draggable key={task.id} draggableId={task.id} index={index}>
                                                    {
                                                        (provided) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                            >

                                                                <KanbanCard task={task} />

                                                            </div>
                                                        )

                                                    }
                                                </Draggable>
                                            ))
                                        }
                                        {provided.placeholder}
                                    </div>

                                )
                            }}
                        </Droppable>

                    </div>

                ))}

            </div>

        </DragDropContext>
    )
}

export default DataKanban
