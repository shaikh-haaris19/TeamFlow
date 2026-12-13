import { useQueryState, parseAsBoolean } from "nuqs";

export const useCreateWorkspaceModal = () => {


    // INITIAL NO QUERY -> WHEN CLICKED ON ADD BUTTON (icon) -> openModal(true) -> QUERY ADDED (/?create-workspace=true) -> MODAL OPENED

    // WHEN MODAL CLOSED -> setOpen(false) -> QUERY UPDATE (/?create-workspace=false) -> QUERY IS REMOVED AS ON DEFAULT VALUE IS FALSE (clearOnDefault: true) -> MODAL CLOSED

    console.log(parseAsBoolean);
    console.log(typeof parseAsBoolean.withDefault);

    const [isOpen, setIsOpen] = useQueryState(
        "create-workspace",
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
