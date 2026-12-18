'use client'

import ResponsiveModal from "../ResponsiveModal";
import CreateWorkspaceForm from "./CreateWorkspaceForm";

import { useCreateWorkspaceModal } from "@/app/(dashboard)/workspaces/hooks/use-create-workspace-modal";

const CreateWorkSpaceModal = () => {

    const { isOpen, setIsOpen, closeModal } = useCreateWorkspaceModal()

    return (
        <ResponsiveModal open={isOpen} onOpenChange={setIsOpen}>
            <CreateWorkspaceForm onCancel={closeModal} />  {/* RENDER AS {children} */}
        </ResponsiveModal>
    )
}

export default CreateWorkSpaceModal
