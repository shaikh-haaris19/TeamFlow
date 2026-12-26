import { useQueryState, parseAsString } from "nuqs";

export const useEditTaskModal = () => {

    // INITIAL NO QUERY -> WHEN CLICKED ON EDIT TASK -> setTaskId(taskId) -> QUERY ADDED (/?edit-task=taskId) -> MODAL OPENED

    // WHEN MODAL CLOSED -> setTaskId(null) -> QUERY UPDATE (/?edit-task=null) -> QUERY IS REMOVED AS taskId is null

    const [taskId, setTaskId] = useQueryState(
        "edit-task",
        parseAsString
    );

    const openModal = (id: string) => setTaskId(id);
    const closeModal = () => setTaskId(null);

    return {
        taskId,
        openModal,
        closeModal,
        setTaskId
    }

};
