import CreateWorkSpaceModal from "@/components/CreateWorkSpaceModal";
import Navbar from "@/components/Navbar";
import SideBar from "@/components/SideBar";
import { Toaster } from "@/components/ui/toast";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

interface DashboardLayoutProps {
    children: React.ReactNode;
}

async function DashboardLayout({ children }: DashboardLayoutProps) {

    return (
        <div className="min-h-screen">
            <NuqsAdapter>

                {/* DISPLAY THE CreateWorkSpaceModal WITH A FALLBACK */}
                <Suspense fallback={null}>
                    <CreateWorkSpaceModal />
                </Suspense>

                <div className="fixed left-0 top-0 hidden h-full w-66 lg:block">
                    <SideBar />
                </div>

                <div className="lg:pl-66 max-w-screen-2xl mx-auto">

                    <Navbar />

                    <main className="mx-auto flex min-h-screen max-w-screen-2xl flex-col px-6 py-8">
                        {children}
                    </main>
                </div>

                <Toaster />
            </NuqsAdapter>
        </div>
    );

}

export default DashboardLayout;