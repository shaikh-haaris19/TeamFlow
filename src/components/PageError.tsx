"use client"

import { AlertTriangle } from "lucide-react"

const PageError = ({ message }: { message: string }) => {
    return (
        <div className="flex flex-col items-center justify-center h-full">

            <AlertTriangle className="size-6 text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground font-medium">
                {message}
            </p>

        </div>
    )
}

export default PageError
