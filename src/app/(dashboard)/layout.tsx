import CreateWorkSpaceModal from "@/features/workspace/components/CreateWorkSpaceModal";
import CreateProjectModal from "@/features/project/components/CreateProjectModal";

import Navbar from "@/components/layout/Navbar";
import SideBar from "@/components/layout/SideBar";

import { NuqsAdapter } from "nuqs/adapters/next/app";
import { TaskProvider } from "@/features/task/context/taskProvider";
import { Suspense } from "react";
import CreateTaskModal from "@/features/task/components/CreateTaskModal";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

async function DashboardLayout({ children }: DashboardLayoutProps) {

    return (
        <div className="min-h-screen">
            <Suspense fallback={null}>
                <NuqsAdapter>
                    <TaskProvider>

                        {/*
                            WHY SUSPENSE?
                            WORKSPACESWITCHER AND CREATEWORKSPACEMODAL USE USEQUERYSTATE() FROM NUQS,
                            WHICH INTERNALLY USES USESEARCHPARAMS() TO ACCESS URL QUERY PARAMETERS.

                            DURING STATIC PRERENDERING (BUILD TIME), THE ACTUAL URL QUERY PARAMETERS
                            ARE NOT AVAILABLE.

                            SUSPENSE ALLOWS NEXT.JS TO PRERENDER THE REST OF THE PAGE WHILE USING
                            THE FALLBACK FOR THE AFFECTED COMPONENTS.

                            WHEN THE USER VISITS THE PAGE, THE AFFECTED COMPONENTS ARE RENDERED
                            IN THE BROWSER USING THE ACTUAL URL QUERY PARAMETERS.
                        */}


                        <CreateWorkSpaceModal />
                        <CreateProjectModal />
                        <CreateTaskModal />


                        <div className="fixed left-0 top-0 hidden h-full w-66 lg:block">
                            <SideBar />
                        </div>

                        <div className="lg:pl-66 max-w-screen-2xl mx-auto">

                            <Navbar />

                            <main className="mx-auto flex min-h-screen max-w-screen-2xl flex-col px-6 py-8">
                                {children}
                            </main>
                        </div>

                    </TaskProvider>
                </NuqsAdapter>
            </Suspense>
        </div>
    );

}

export default DashboardLayout;