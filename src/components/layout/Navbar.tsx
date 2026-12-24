import { UserButton } from '@clerk/nextjs';

import MobileSideBar from '@/components/layout/MobileSideBar';
import { Skeleton } from '@/components/ui/skeleton';

const Navbar = () => {
    return (
        <nav className="flex items-center justify-between pt-4 px-6">

            <div className="flex-col hidden lg:flex">
                <h1 className="text-2xl font-semibold">Home</h1>
                <p className="text-muted-foreground">Monitor All Of Your Project And Task Here</p>
            </div>

            <MobileSideBar />

            <UserButton
                fallback={
                    <Skeleton className="size-10 rounded-full" />
                }
                appearance={{
                    elements: {
                        userButtonAvatarBox: { width: 40, height: 40 },
                        avatarBox: { width: 40, height: 40 },
                    },
                }} />

        </nav>
    )
}

export default Navbar
