'use client'

import ResponsiveModal from "@/components/shared/ResponsiveModal";
import CreateProjectForm from "../components/CreateProjectForm";

import { useCreateProjectModal } from "../hooks/use-create-project-modal";

const CreateProjectModal = () => {

    const { isOpen, setIsOpen, closeModal } = useCreateProjectModal()

    return (
        <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
            <CreateProjectForm onCancel={closeModal} />  {/* RENDER AS {children} */}
        </ResponsiveModal>
    )
}

export default CreateProjectModal
