import { useParams } from "next/navigation"

const useTaskId = () : string => {

    const { taskId } = useParams<{ taskId: string }>()

    return taskId;

}

export default useTaskId
