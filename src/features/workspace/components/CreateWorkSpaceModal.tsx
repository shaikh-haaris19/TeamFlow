'use client'

import ResponsiveModal from "../../../components/shared/ResponsiveModal";
import CreateWorkspaceForm from "./CreateWorkspaceForm";

import { useCreateWorkspaceModal } from "../hooks/use-create-workspace-modal";

const CreateWorkSpaceModal = () => {

    const { isOpen, setIsOpen, closeModal } = useCreateWorkspaceModal()

    return (
        <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
            <CreateWorkspaceForm onCancel={closeModal} />  {/* RENDER AS {children} */}
        </ResponsiveModal>
    )
}

export default CreateWorkSpaceModal
