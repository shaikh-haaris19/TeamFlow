import { useParams } from "next/navigation"

const useWorkSpaceId = () : string => {

    const { workspaceId } = useParams<{ workspaceId: string }>()

    return workspaceId;

}

export default useWorkSpaceId
