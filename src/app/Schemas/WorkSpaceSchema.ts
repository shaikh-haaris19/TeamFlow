import { z } from "zod";


export const WorkSpaceSchema = z.object({

    name: z.string().min(1, { message: "Workspace Name is required" })

})