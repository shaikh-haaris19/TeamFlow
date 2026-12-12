import { randomUUID } from "crypto";
import db from "@/db_config/connectDB";
import { workSpaces } from "@/db_config/schema/workSpace";



// CREATE WORKSPACE API
export async function POST(req: Request) {

    try {

        // GET WORKSPACE NAME
        const { name, imageUrl } = await req.json();

        // GENERATE A UNIQUE WORKSPACE ID
        const workspaceId = randomUUID();

        // SAVE THE WORKSPACE TO THE DATABASE
        await db.insert(workSpaces).values({
            workspaceId,
            name,
            imageUrl
        });

        return Response.json({ success: true, message: "Workspace created successfully", workspaceId }, { status: 201 });

    } catch (error) {

        console.error("Error creating workspace:", error);
        return Response.json({ message: "Error creating workspace" }, { status: 500 });

    }

}


// GET WORKSPACES API
export async function GET() {

    try {

        // FETCH ALL WORKSPACES FROM THE DATABASE
        const workspaces = await db.select().from(workSpaces);

        return Response.json({ success: true, workspaces }, { status: 200 });

    } catch (error) {

        console.error("Error fetching workspaces:", error);
        return Response.json({ message: "Error fetching workspaces" }, { status: 500 });

    }

}