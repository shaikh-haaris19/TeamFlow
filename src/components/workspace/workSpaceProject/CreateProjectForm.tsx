"use client"
import Image from "next/image"
import { useRef, useState } from "react"
import { useRouter } from "next/navigation"

import UseWorkSpaceId from "@/app/(dashboard)/workspaces/hooks/use-workspace-id"
import { CreateProjectSchema } from "@/app/Schemas/WorkSpaceProjectSchema"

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

interface CreateProjectFormProps {
    onCancel?: () => void;
}

const CreateProjectForm = ({ onCancel }: CreateProjectFormProps) => {

    const router = useRouter()

    const inputRef = useRef<HTMLInputElement>(null)
    const [isUploading, setIsUploading] = useState(false)

    const workspaceId = UseWorkSpaceId()

    const form = useForm<z.infer<typeof CreateProjectSchema>>({
        resolver: zodResolver(CreateProjectSchema),
        defaultValues: {
            name: "",
            imageUrl: undefined,
        },
    })

    // HANDLE FORM SUBMISSION
    const onSubmit = async (formData: z.infer<typeof CreateProjectSchema>) => {

        try {

            const imageUrl = await resolveImageUrl(formData.imageUrl);

            const { data } = await axios.post(`/api/workspaces/${workspaceId}/projects`, {
                name: formData.name,
                imageUrl,
            });

            if (data.success) {

                toast.add({
                    type: "success",
                    description: data.message || "Project created successfully.",
                })

                form.reset();

                // REDIRECT TO THE NEWLY CREATED WORKSPACE PAGE
                router.push(`/workspaces/${workspaceId}/projects/${data.projectId}`);

            }

        } catch (error) {

            console.error("Error creating project:", error);

            toast.add({
                type: "error",
                description: "An error occurred while creating the project.",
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

    return (
        <Card className="w-full h-full border-none shadow-none">

            <CardHeader className="flex-col p-7">
                <CardTitle className="text-xl font-semibold">Create Project</CardTitle>
                <CardDescription className="text-sm text-muted-foreground">
                    Create A New Project In The WorkSpace.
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
                                        placeholder="My Workspace"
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
                                                        alt="Workspace Icon"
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
                            Create Project
                        </Button>
                    </div>

                </form>
            </CardContent>

        </Card>
    )
}

export default CreateProjectForm
