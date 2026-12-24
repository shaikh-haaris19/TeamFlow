import { useQueryState, parseAsBoolean } from "nuqs";

export const useCreateTaskModal = () => {


    // INITIAL NO QUERY -> WHEN CLICKED ON ADD BUTTON (icon) -> openModal(true) -> QUERY ADDED (/?create-task=true) -> MODAL OPENED

    // WHEN MODAL CLOSED -> setOpen(false) -> QUERY UPDATE (/?create-task=false) -> QUERY IS REMOVED AS ON DEFAULT VALUE IS FALSE (clearOnDefault: true) -> MODAL CLOSED

    const [isOpen, setIsOpen] = useQueryState(
        "create-task",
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
