import { getClerkId } from '@/lib/auth';

import WorkSpaceMembersList from '@/components/workspace/WorkSpaceMembersList';

const WorkSpaceMembers = async () => {

    const userId = await getClerkId();

  return (
    <div className="w-full lg:max-w-xl">
      <WorkSpaceMembersList />
    </div>
  )
}

export default WorkSpaceMembers
