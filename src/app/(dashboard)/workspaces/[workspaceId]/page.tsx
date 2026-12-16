import { getClerkId } from "@/lib/auth";

const WorkSpace = async () => {

  const userId = await getClerkId();

  return (
    <div>
      <h1>WorkSpace</h1>
    </div>
  )
}

export default WorkSpace
