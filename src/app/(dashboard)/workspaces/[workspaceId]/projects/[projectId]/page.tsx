import { getClerkId } from "@/lib/auth";

const WorkSpaceProject = async () => {

  const userId = await getClerkId();

  return (
    <div>
      <h1>WorkSpace Project</h1>
    </div>
  )
}

export default WorkSpaceProject
