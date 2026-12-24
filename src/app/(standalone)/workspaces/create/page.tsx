import { getClerkId } from "@/lib/auth";

import CreateWorkSpaceForm from "@/features/workspace/components/CreateWorkspaceForm";

const CreateWorkSpace = async () => {

  const userId = await getClerkId();

  return (
    <div className="w-full lg:max-w-xl">
      <CreateWorkSpaceForm />
    </div>
  )
}

export default CreateWorkSpace
