import { JSX, useState } from 'react'

import ResponsiveModal from '@/components/workspace/ResponsiveModal'

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Button, type ButtonVariant } from "@/components/ui/button"


export const UseConfirm = (

    title: string,
    message: string,
    variant: ButtonVariant = "primary",

): [() => Promise<unknown>, () => JSX.Element] => {

    const [promise, setPromise] = useState<{ resolve: (value: boolean) => void } | null>(null)

    // OPEN MODAL AND RETURN PROMISE AND WHEN PROMISE IS RESOLVED/REJECTED RETURNS TRUE/FALSE
    const confirm = () => {
        return new Promise((resolve) => {
            setPromise({ resolve })
        })
    }

    // CLOSE MODAL
    const handleClose = () => {
        setPromise(null)
    }

    // FOR DELETE CONFIRMATION
    const handleConfirm = () => {

        promise?.resolve(true)
        handleClose()

    }

    // FOR CANCEL CONFIRMATION
    const handleCancel = () => {

        promise?.resolve(false)
        handleClose()

    }


    const ConfirmationDialog = () => (

        <ResponsiveModal open={promise !== null} onOpenChange={handleClose}>

            <Card className="w-full h-full border-none shadow-none">
                <CardContent className="pt-8">

                    <CardHeader>

                        <CardTitle>{title}</CardTitle>
                        <CardDescription>{message}</CardDescription>

                    </CardHeader>

                    {/* BUTTONS */}
                    <div className="flex flex-col w-full pt-4 gap-y-2 lg:flex-row gap-x-2 items-center justify-end">

                        <Button
                            variant={variant}
                            onClick={handleCancel}
                            className="w-full lg:w-auto"
                        >
                            Cancel
                        </Button>

                        <Button
                            variant={variant}
                            onClick={handleConfirm}
                            className="w-full lg:w-auto"
                        >
                            Confirm
                        </Button>

                    </div>

                </CardContent>
            </Card>

        </ResponsiveModal>

    )

    return [
        confirm,
        ConfirmationDialog
    ]

}

