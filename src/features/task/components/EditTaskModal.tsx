'use client'

import ResponsiveModal from "@/components/shared/ResponsiveModal"

import { useEditTaskModal } from "../hooks/use-edit-task-modal";
import EditTaskFormWrapper from "./EditTaskFormWrapper";

const EditTaskModal = () => {

    const { taskId, closeModal } = useEditTaskModal()

    return (
        <ResponsiveModal open={!!taskId} onOpenChange={closeModal}>
            {taskId && <EditTaskFormWrapper taskId={taskId} onCancel={closeModal} />}
        </ResponsiveModal>
    )
}

export default EditTaskModal
