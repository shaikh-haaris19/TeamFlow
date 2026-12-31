import { TaskProvider } from "@/features/task/context/taskProvider";

import CreateTaskModal from "@/features/task/components/CreateTaskModal";
import EditTaskModal from "@/features/task/components/EditTaskModal";

interface WorkspaceProjectTaskLayoutProps {
    children: React.ReactNode;
}

async function WorkspaceProjectTaskLayout({ children }: WorkspaceProjectTaskLayoutProps) {

    return (
        <TaskProvider>

            <CreateTaskModal />
            <EditTaskModal />
            
            {children}

        </TaskProvider>
    );

}

export default  WorkspaceProjectTaskLayout;