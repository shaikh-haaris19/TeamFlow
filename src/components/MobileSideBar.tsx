"use client"

import { MenuIcon } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet"
import { Button } from "./ui/button";
import SideBar from "./SideBar";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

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
