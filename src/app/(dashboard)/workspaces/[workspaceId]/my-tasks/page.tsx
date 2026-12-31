import { getClerkId } from "@/lib/auth";
import TaskSwitcher from "@/features/task/components/taskSwitcher";

const WorkSpace = async () => {

  const userId = await getClerkId();

  return <TaskSwitcher hideProjectFilter={false} />;
  
}

export default WorkSpace
