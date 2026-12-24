"use client"

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

import axios from "axios";

interface JoinWorkspaceFormProps {
    initialValues: {
        workspaceId: string;
        workspaceName: string;
        workspaceInviteCode: string;
    }
}

const JoinWorkspaceForm = ({
    initialValues
}: JoinWorkspaceFormProps) => {


    const router = useRouter();

    const [isJoining, setIsJoining] = useState(false);

    const handleJoinWorkSpace = async () => {

        setIsJoining(true);

        try {

            const { data } = await axios.post(`/api/workspaces/${initialValues.workspaceId}/join`, {
                code: initialValues.workspaceInviteCode
            });

            if (data.success) {

                // REDIRECT TO THE WORKSPACE PAGE 
                router.push(`/workspaces/${initialValues.workspaceId}`);

            }



        } catch (error) {


            console.error("Error joining workspace:", error);
            if (axios.isAxiosError(error)) {

                toast.add({
                    type: "error",
                    description: error.response?.data?.error,
                })

            } else {
                
                toast.add({
                    type: "error",
                    description: "An error occurred while joining the workspace.",
                })
            }

        } finally {
            setIsJoining(false);
        }

    }

    return (
        <Card className="w-full h-full border-none shadow-none">

            <CardHeader className="p-7">
                <CardTitle className="text-xl font-bold">
                    Join Workspace
                </CardTitle>
                <CardDescription>
                    You&apos;ve been invited to join <strong>{initialValues.workspaceName}</strong> workspace.
                </CardDescription>
            </CardHeader>

            <div className="px-7">
                <Separator />
            </div>

            <CardContent className="p-7">
                <div className="flex flex-col lg:flex-row items-center justify-between">

                    <Button disabled={isJoining} render={<Link href="/" />} nativeButton={false} variant="destructive" className="w-full lg:w-fit">
                        Cancel
                    </Button>

                    <Button disabled={isJoining} onClick={handleJoinWorkSpace} variant="teritary" className="w-full lg:w-fit">
                        Join Workspace
                    </Button>

                </div>
            </CardContent>

        </Card>
    )
}

export default JoinWorkspaceForm
