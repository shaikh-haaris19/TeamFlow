'use client'

import ResponsiveModal from "../ResponsiveModal";
import CreateProjectForm from "./CreateProjectForm";

import { useCreateProjectModal } from "@/app/(dashboard)/workspaces/[workspaceId]/projects/hooks/use-create-project-modal";

const CreateProjectModal = () => {

    const { isOpen, setIsOpen, closeModal } = useCreateProjectModal()

    return (
        <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
            <CreateProjectForm onCancel={closeModal} />  {/* RENDER AS {children} */}
        </ResponsiveModal>
    )
}

export default CreateProjectModal
