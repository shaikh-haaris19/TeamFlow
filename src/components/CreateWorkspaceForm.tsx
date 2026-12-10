"use client"
import { WorkSpaceSchema } from "@/app/Schemas/WorkSpaceSchema"

import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm } from "react-hook-form"

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"

import {
    Field,
    FieldError,
    FieldLabel,
} from "@/components/ui/field"

import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Separator } from "./ui/separator"

import axios from "axios"
import { toast } from "@/components/ui/toast"

const CreateWorkspaceForm = () => {

    const form = useForm<z.infer<typeof WorkSpaceSchema>>({
        resolver: zodResolver(WorkSpaceSchema),
        defaultValues: {
            name: "",
        },
    })

    // HANDLE FORM SUBMISSION
    const onSubmit = async (formData: z.infer<typeof WorkSpaceSchema>) => {

        try {

            const { data } = await axios.post("/api/workspaces", formData);

            if (data.success) {
                
                toast.add({
                    type: "success",
                    description: "Workspace has been created.",
                })

            }

        } catch (error) {

            console.error("Error creating workspace:", error);

            toast.add({
                type: "error",
                description: "An error occurred while creating the workspace.",
            })

        } finally {
            form.reset();
        }

    }

    return (
        <Card className="w-full h-full border-none shadow-none">

            <CardHeader className="flex-col p-7">
                <CardTitle className="text-xl font-semibold">Create Workspace</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                    Create a new workspace to collaborate with your team.
                </CardDescription>
            </CardHeader>

            <div className="px-7">
                <Separator />
            </div>

            <CardContent className="p-7">
                <form onSubmit={form.handleSubmit(onSubmit)}>

                    <div className="flex flex-col gap-y-4">
                        <Controller
                            name="name"
                            control={form.control}
                            render={({ field, fieldState }) => (
                                <Field data-invalid={fieldState.invalid}>
                                    <FieldLabel htmlFor={field.name} className="text-sm pl-1 font-semibold">
                                        Workspace Name
                                    </FieldLabel>
                                    <Input
                                        {...field}
                                        id={field.name}
                                        aria-invalid={fieldState.invalid}
                                        placeholder="My Workspace"
                                        autoComplete="off"
                                    />
                                    {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                </Field>
                            )}
                        />
                    </div>

                    <Separator className="my-7" />

                    <div className="flex items-center justify-between gap-2">
                        <Button variant="destructive">
                            Cancel
                        </Button>
                        <Button variant="primary" type="submit">
                            Create Workspace
                        </Button>
                    </div>

                </form>
            </CardContent>

        </Card>
    )
}

export default CreateWorkspaceForm
