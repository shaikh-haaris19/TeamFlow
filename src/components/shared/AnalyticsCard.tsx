"use client";

import {
    Card,
    CardHeader,
    CardDescription,
    CardTitle,
} from "@/components/ui/card";

import { FaCaretUp, FaCaretDown } from "react-icons/fa";

interface AnalyticsPageProps {
    title: string;
    value: number;
    variant: "inc" | "desc";
    increaseValue: number;
}

const AnalyticsCard = ({ title, value, variant, increaseValue }: AnalyticsPageProps) => {

    const IconColor = variant === "inc" ? "text-emerald-500" : "text-red-500";
    const IncreasedValueColor = IconColor;
    const Icon = variant === "inc" ? FaCaretUp : FaCaretDown;

    return (
        <Card className="flex-1 min-w-0 rounded-none border-none shadow-none ring-0 outline-none">

            <CardHeader>

                <div className="flex items-center gap-x-3">

                    <CardDescription className="flex items-center gap-x-2 font-medium overflow-hidden">
                        <span className="truncate text-base">{title}</span>
                    </CardDescription>

                    <div className="flex items-center gap-x-1">
                        <Icon className={`${IconColor} size-4`} />
                        <span className={`${IncreasedValueColor} truncate text-base font-medium`}>({increaseValue})</span>
                    </div>

                </div>

                <CardTitle className="text-3xl font-semibold">{value}</CardTitle>

            </CardHeader>
        </Card>
    )
}

export default AnalyticsCard
