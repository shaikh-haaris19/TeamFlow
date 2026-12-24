import { useQueryState, parseAsBoolean } from "nuqs";

export const useCreateProjectModal = () => {


    // INITIAL NO QUERY -> WHEN CLICKED ON ADD BUTTON (icon) -> openModal(true) -> QUERY ADDED (/?create-project=true) -> MODAL OPENED

    // WHEN MODAL CLOSED -> setOpen(false) -> QUERY UPDATE (/?create-project=false) -> QUERY IS REMOVED AS ON DEFAULT VALUE IS FALSE (clearOnDefault: true) -> MODAL CLOSED

    const [isOpen, setIsOpen] = useQueryState(
        "create-project",
        parseAsBoolean.withDefault(false).withOptions({
            clearOnDefault: true
        })
    );

    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);

    return {
        isOpen,
        openModal,
        closeModal,
        setIsOpen
    }

};
