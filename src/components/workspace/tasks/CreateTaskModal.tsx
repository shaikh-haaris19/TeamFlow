'use client'

import ResponsiveModal from "../ResponsiveModal";

import { useCreateTaskModal } from "@/app/(dashboard)/workspaces/[workspaceId]/projects/[projectId]/(tasks)/hooks/use-create-task-modal";
import CreateTaskFormWrapper from "./CreateTaskFormWrapper";

const CreateWorkSpaceModal = () => {

    const { isOpen, setIsOpen, closeModal } = useCreateTaskModal()

    return (
        <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
            <CreateTaskFormWrapper onCancel={closeModal} />
        </ResponsiveModal>
    )
}

export default CreateWorkSpaceModal
