import { z } from "zod";

export const CreateProjectSchema = z.object({

    name: z.string().min(1, { message: "Project Name is required" }),

    // ALLOWS image TO ACCEPT EITHER A FILE OBJECT OR A STRING URL
    imageUrl: z.union([
        z.instanceof(File),
        z.string().transform((val) => val === "" ? undefined : val).optional()
    ]),

})

export const UpdateProjectSchema = z.object({

    name: z.string().min(1, { message: "Must be at least 1 character" }).optional(),

    // ALLOWS image TO ACCEPT EITHER A FILE OBJECT OR A STRING URL
    imageUrl: z.union([
        z.instanceof(File),
        z.string().transform((val) => val === "" ? undefined : val).optional()
    ]),

})
