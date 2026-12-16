"use client"
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import useWorkSpaceId from '@/app/(dashboard)/workspaces/hooks/use-workspace-id'

import { cn } from '../lib/utils'
import { SettingsIcon, UsersIcon } from 'lucide-react'
import { GoCheckCircle, GoCheckCircleFill, GoHome, GoHomeFill } from 'react-icons/go'


// Navigation routes
const NavigationRoutes = [
    {
        label: 'Home',
        href: '',
        icon: GoHome,
        activeIcon: GoHomeFill,
    },
    {
        label: 'My Tasks',
        href: '/tasks',
        icon: GoCheckCircle,
        activeIcon: GoCheckCircleFill,
    },
    {
        label: 'Settings',
        href: '/settings',
        icon: SettingsIcon,
        activeIcon: SettingsIcon,
    },
    {
        label: 'Members',
        href: '/members',
        icon: UsersIcon,
        activeIcon: UsersIcon,
    },
]

const Navigation = () => {

    const workspaceId = useWorkSpaceId();
    const currentPath = usePathname();

    return (
        <ul className="flex flex-col gap-2">

            {
                NavigationRoutes.map((route) => {

                    const fullHref = `/workspaces/${workspaceId}${route.href}`;
                    const isActive = currentPath === fullHref;
                    const Icon = isActive ? route.activeIcon : route.icon

                    return (
                        <Link key={route.label} href={fullHref}>

                            {/* cn() : JOINS CLASSNAME WITH CONDITIONAL CLASSES AND AVOID DUPLICATE CLASSES */}
                            <div className={cn("flex items-center gap-2.5 p-2.5 rounded-md font-medium hover:text-primary transition text-neutral-500", isActive && "bg-white shadow-sm hover:opacity-100 text-primary")}>
                                <Icon className="size-5 text-neutral-500" />
                                <span>{route.label}</span>
                            </div>

                        </Link>
                    )
                })
            }

        </ul>
    )
}

export default Navigation
