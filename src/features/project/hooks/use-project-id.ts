import { useParams } from "next/navigation"

const useProjectId = () : string => {

    const { projectId } = useParams<{ projectId: string }>()

    return projectId;

}

export default useProjectId
