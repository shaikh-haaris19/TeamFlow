import { TaskProvider } from "@/features/task/context/taskProvider";

import CreateTaskModal from "@/features/task/components/CreateTaskModal";
import EditTaskModal from "@/features/task/components/EditTaskModal";

interface TaskLayoutProps {
    children: React.ReactNode;
}

async function TaskLayout({ children }: TaskLayoutProps) {

    return (
        <TaskProvider>

            <CreateTaskModal />
            <EditTaskModal />
            
            {children}

        </TaskProvider>
    );

}

export default TaskLayout;