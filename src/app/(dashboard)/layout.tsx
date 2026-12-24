import CreateWorkSpaceModal from "@/features/workspace/components/CreateWorkSpaceModal";
import CreateProjectModal from "@/features/project/components/CreateProjectModal";
import CreateTaskModal from "@/features/task/components/CreateTaskModal";

import Navbar from "@/components/layout/Navbar";
import SideBar from "@/components/layout/SideBar";

import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

async function DashboardLayout({ children }: DashboardLayoutProps) {

    return (
        <div className="min-h-screen">
            <NuqsAdapter>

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
                <Suspense fallback={null}>
                    <CreateWorkSpaceModal />
                </Suspense>

                <Suspense fallback={null}>
                    <CreateProjectModal />
                </Suspense>

                <Suspense fallback={null}>
                    <CreateTaskModal />
                </Suspense>

                <div className="fixed left-0 top-0 hidden h-full w-66 lg:block">
                    <Suspense fallback={null}>
                        <SideBar />
                    </Suspense>
                </div>

                <div className="lg:pl-66 max-w-screen-2xl mx-auto">

                    <Navbar />

                    <main className="mx-auto flex min-h-screen max-w-screen-2xl flex-col px-6 py-8">
                        {children}
                    </main>
                </div>

            </NuqsAdapter>
        </div>
    );

}

export default DashboardLayout;