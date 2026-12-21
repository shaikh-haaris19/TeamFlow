"use client"
import Image from "next/image"
import { useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { UseConfirm } from "@/hooks/use-confirm"

import { UpdateProjectSchema } from "@/app/Schemas/WorkSpaceProjectSchema"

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

import {
    Avatar,
    AvatarFallback,
} from "@/components/ui/avatar"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { ImageIcon, Loader } from "lucide-react"
import { toast } from "@/components/ui/toast"

import axios from "axios"

interface UpdateProjectFormProps {
    onCancel?: () => void;
    initialValues: {
        workspaceId: string;
        projectId: string;
        name: string;
        imageUrl?: string;
    };
}

const UpdateProjectForm = ({ onCancel, initialValues }: UpdateProjectFormProps) => {

    const router = useRouter()

    const inputRef = useRef<HTMLInputElement>(null)
    const [isUploading, setIsUploading] = useState<boolean>(false)
    const [isDeleting, setIsDeleting] = useState<boolean>(false)


    // [funcWithPromise, Dialog] = UseConfirm(title, message, variant)
    const [confirmDelete, DeleteDialog] = UseConfirm(
        "Delete Workspace",
        "Are you sure you want to delete this workspace? This action cannot be undone.",
        "destructive"
    )

    const form = useForm<z.infer<typeof UpdateProjectSchema>>({
        resolver: zodResolver(UpdateProjectSchema),
        defaultValues: {
            name: initialValues.name,
            imageUrl: initialValues?.imageUrl,
        },
    })

    // HANDLE FORM SUBMISSION
    const onSubmit = async (formData: z.infer<typeof UpdateProjectSchema>) => {

        try {

            const imageUrl = await resolveImageUrl(formData.imageUrl);

            const { data } = await axios.patch(`/api/workspaces/${initialValues.workspaceId}/projects?projectId=${initialValues.projectId}`, {
                name: formData.name,
                imageUrl,
            });

            if (data.success) {

                toast.add({
                    type: "success",
                    description: data.message || "Project updated successfully.",
                })

                form.reset();

                // REDIRECT TO THE NEWLY CREATED WORKSPACE PAGE
                router.push(`/workspaces/${initialValues.workspaceId}/projects/${data.projectId}`);

            }

        } catch (error) {

            console.error("Error updating project:", error);

            toast.add({
                type: "error",
                description: "An error occurred while updating the project.",
            })

        }

    }

    // RESOLVE IMAGE URL
    const resolveImageUrl = async (image: File | string | undefined) => {

        if (image instanceof File) {
            setIsUploading(true);
            try {
                return await uploadImageToCloudinary(image);
            } finally {
                setIsUploading(false);
            }

        }

    }

    // UPLOAD IMAGE TO CLOUDINARY
    const uploadImageToCloudinary = async (file: File) => {

        const body = new FormData();
        body.append("workspaceImage", file);

        const { data } = await axios.post("/api/upload", body);
        return data.imageUrl;

    }

    // HANDLE IMAGE CHANGE
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {

        const file = e.target.files?.[0];

        if (file) {
            form.setValue("imageUrl", file);
        }

    }

    // HANDLE DELETE PROJECT || TODO : IMPLEMENT DELETE PROJECT API CALL
    const handleDeleteProject = async () => {

        setIsDeleting(true);

        const confirmed = await confirmDelete();

        if (!confirmed) {
            setIsDeleting(false);
            return;
        }

        try {

            const { data } = await axios.delete(`/api/workspaces/${initialValues.workspaceId}/projects/${initialValues.projectId}`);

            if (data.success) {

                toast.add({
                    type: "success",
                    description: data.message || "Project deleted successfully.",
                })

                // REDIRECT TO THE WORKSPACE AFTER DELETION
                router.push(`/workspaces/${initialValues.workspaceId}`);

            }

        } catch (error) {

            console.error("Error deleting workspace:", error);
            toast.add({
                type: "error",
                description: "An error occurred while deleting the workspace.",
            })

        } finally {
            setIsDeleting(false);
        }

    }

    return (

        <div className="flex flex-col gap-y-4">


            {/* CONFIRMATION DIALOGS */}
            <DeleteDialog />


            {/* EDIT WORKSPACE FORM TO UPDATE EXISTING WORKSPACE PROFILE-IMAGE & NAME */}
            <Card className="w-full h-full border-none shadow-none">

                <div className="flex items-center justify-start mx-2 space-y-0">
                    <Button size="sm" variant="ghost"
                        onClick={
                            onCancel ? onCancel : () => router.push(`/workspaces/${initialValues.workspaceId}/projects/${initialValues.projectId}`)
                        }>
                        &larr; Back
                    </Button>
                </div>
                <CardHeader className="flex flex-col items-center gap-x-4 p-7 space-y-0">
                    <CardTitle className="text-xl font-semibold">Update Project</CardTitle>
                    <CardDescription className="text-sm text-muted-foreground">
                        Update your project details.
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
                                            Project Name
                                        </FieldLabel>
                                        <Input
                                            {...field}
                                            id={field.name}
                                            aria-invalid={fieldState.invalid}
                                            placeholder="My Project"
                                            autoComplete="off"
                                        />
                                        {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                            <Controller
                                name="imageUrl"
                                control={form.control}
                                render={({ field, fieldState }) => (
                                    <Field data-invalid={fieldState.invalid}>
                                        <FieldLabel htmlFor={field.name} className="text-sm pl-1 font-semibold">
                                            Project Icon
                                        </FieldLabel>

                                        <div className="flex flex-col gap-y-2">
                                            <div className="flex items-center gap-x-5">

                                                {/* DISPLAY THE SELECTED IMAGE OR A DEFAULT AVATAR */}
                                                {field.value ? (
                                                    <div className="size-18 relative rounded-md overflow-hidden">
                                                        <Image
                                                            alt="Project Icon"
                                                            fill
                                                            className="object-cover rounded-md"
                                                            src={
                                                                field.value instanceof File
                                                                    ? URL.createObjectURL(field.value)
                                                                    : field.value
                                                            }
                                                        />
                                                    </div>
                                                ) : (
                                                    <Avatar className="size-18">
                                                        <AvatarFallback>
                                                            <ImageIcon className="size-9 text-neutral-400" />
                                                        </AvatarFallback>
                                                    </Avatar>
                                                )}

                                                <div>
                                                    <p>Project Icon</p>
                                                    <p>JPG, PNG, JPEG, MAX 1MB</p>
                                                    <input
                                                        className="hidden"
                                                        type="file"
                                                        accept=".jpg, .jpeg, .png"
                                                        ref={inputRef}
                                                        onChange={handleImageChange}
                                                    />
                                                    {
                                                        field.value ? (
                                                            <Button
                                                                variant="destructive"
                                                                className="w-fit mt-2"
                                                                type="button"
                                                                onClick={() => {
                                                                    field.onChange(null);

                                                                    if (inputRef.current) {
                                                                        inputRef.current.value = "";
                                                                    }

                                                                }}
                                                                disabled={isUploading}
                                                            >
                                                                {isUploading ? <Loader className="animate-spin" /> : "Remove Image"}
                                                            </Button>
                                                        ) : (
                                                            <Button
                                                                variant="teritary"
                                                                className="w-fit mt-2"
                                                                type="button"
                                                                onClick={() => inputRef.current?.click()}
                                                                disabled={isUploading}
                                                            >
                                                                {isUploading ? <Loader className="animate-spin" /> : "Upload Image"}
                                                            </Button>
                                                        )
                                                    }
                                                </div>
                                            </div>
                                        </div>
                                        {fieldState.invalid && <FieldError className="pl-1" errors={[fieldState.error]} />}
                                    </Field>
                                )}
                            />

                        </div>

                        <Separator className="my-7" />

                        <div className="flex items-center justify-between gap-2">
                            <Button onClick={onCancel} className={cn(!onCancel && "invisible")} variant="destructive">
                                Cancel
                            </Button>
                            <Button variant="primary" type="submit">
                                Save Changes
                            </Button>
                        </div>

                    </form>
                </CardContent>

            </Card>




            {/* DELETE PROJECT */}
            <Card className="w-full h-full border-none shadow-none">

                <CardContent className="p-7">

                    <div className="flex flex-col">
                        <h3 className="font-bold">Danger Zone</h3>
                        <p className="text-sm text-muted-foreground">
                            Deleting A Project Is Irreversible. All Data Associated With This Project Will Be Permanently Deleted.
                        </p>

                        <div className="py-8">
                            <Separator />
                        </div>

                        <Button className="mt-6 w-fit ml-auto" type="button" variant="destructive" disabled={isDeleting} onClick={() => handleDeleteProject()}>
                            Delete Project
                        </Button>
                    </div>

                </CardContent>

            </Card>


        </div>
    )
}

export default UpdateProjectForm
