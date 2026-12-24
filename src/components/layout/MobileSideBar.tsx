"use client"

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import SideBar from "@/components/layout/SideBar";
import { MenuIcon } from "lucide-react";

const MobileSideBar = () => {

    const [isOpen, setIsOpen] = useState(false);

    const pathName = usePathname();

    useEffect(() => {
        setIsOpen(false);
    }, [pathName]);

    return (
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger render={
                <Button size="icon" variant="outline" className="lg:hidden">
                    <MenuIcon className="size-5 text-neutral-500" />
                </Button>
            } />
            <SheetContent side="left" className="p-0">
                <SideBar />
            </SheetContent>
        </Sheet>
    )
}

export default MobileSideBar
