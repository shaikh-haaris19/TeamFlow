import { useParams } from "next/navigation"

const UseWorkSpaceId = () : string => {

    const { workspaceId } = useParams<{ workspaceId: string }>()

    return workspaceId;

}

export default UseWorkSpaceId
