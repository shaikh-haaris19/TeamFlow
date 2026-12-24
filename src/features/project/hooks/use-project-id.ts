import { useParams } from "next/navigation"

const UseProjectId = () : string => {

    const { projectId } = useParams<{ projectId: string }>()

    return projectId;

}

export default UseProjectId
