"use client";

import { useEffect, useState } from 'react';

import { UserButton } from '@clerk/nextjs';
import { Skeleton } from '@/components/ui/skeleton';

import MobileSideBar from '@/components/layout/MobileSideBar';

const Navbar = () => {

    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    if (!isMounted) {
        return <Skeleton className="size-10 rounded-full" />;
    }

    return (
        <nav className="flex items-center justify-between pt-4 px-6">

            <div className="flex-col hidden lg:flex">
                <h1 className="text-2xl font-semibold">Home</h1>
                <p className="text-muted-foreground">Monitor All Of Your Project And Task Here</p>
            </div>

            <MobileSideBar />

            <UserButton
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
